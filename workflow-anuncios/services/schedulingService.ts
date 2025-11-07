import { AdContent, ScheduleConfig, PlatformConfig } from '../types';

interface ScheduledPost {
  id: string;
  adContentId: string;
  platform: string;
  scheduledTime: Date;
  status: 'pending' | 'published' | 'failed' | 'cancelled';
  retryCount: number;
  lastAttempt?: Date;
  errorMessage?: string;
  publishedAt?: Date;
}

class SchedulingService {
  private scheduledPosts: Map<string, ScheduledPost[]> = new Map();
  private timers: Map<string, NodeJS.Timeout> = new Map();
  private isInitialized = false;

  constructor() {
    this.initializeScheduler();
  }

  private initializeScheduler() {
    if (this.isInitialized) return;
    
    // Carregar posts agendados do localStorage
    this.loadScheduledPosts();
    
    // Iniciar timers para posts pendentes
    this.startPendingTimers();
    
    // Configurar limpeza periódica de posts antigos
    setInterval(() => {
      this.cleanupOldPosts();
    }, 24 * 60 * 60 * 1000); // 24 horas

    this.isInitialized = true;
  }

  async schedulePost(adContent: AdContent, config: ScheduleConfig): Promise<string> {
    const scheduleId = this.generateId();
    
    const scheduledPost: ScheduledPost = {
      id: scheduleId,
      adContentId: adContent.id,
      platform: config.platforms[0], // Para compatibilidade, usar primeira plataforma
      scheduledTime: config.scheduledDate,
      status: 'pending',
      retryCount: 0
    };

    // Salvar no storage
    this.saveScheduledPost(scheduledPost);

    // Configurar timer
    this.scheduleTimer(scheduledPost);

    return scheduleId;
  }

  async scheduleMultiplePosts(adContent: AdContent, platformConfigs: PlatformConfig[], scheduledDate: Date): Promise<string[]> {
    const scheduleIds: string[] = [];

    for (const platformConfig of platformConfigs) {
      if (!platformConfig.isEnabled) continue;

      const scheduleId = this.generateId();
      
      const scheduledPost: ScheduledPost = {
        id: scheduleId,
        adContentId: adContent.id,
        platform: platformConfig.platform,
        scheduledTime: scheduledDate,
        status: 'pending',
        retryCount: 0
      };

      this.saveScheduledPost(scheduledPost);
      this.scheduleTimer(scheduledPost);
      
      scheduleIds.push(scheduleId);
    }

    return scheduleIds;
  }

  async reschedulePost(scheduleId: string, newDate: Date): Promise<boolean> {
    const scheduledPost = this.getScheduledPost(scheduleId);
    if (!scheduledPost) {
      throw new Error('Post agendado não encontrado');
    }

    // Cancelar timer existente
    this.cancelTimer(scheduleId);

    // Atualizar agendamento
    scheduledPost.scheduledTime = newDate;
    scheduledPost.status = 'pending';
    
    this.saveScheduledPost(scheduledPost);
    this.scheduleTimer(scheduledPost);

    return true;
  }

  async cancelScheduledPost(scheduleId: string): Promise<boolean> {
    const scheduledPost = this.getScheduledPost(scheduleId);
    if (!scheduledPost) {
      return false;
    }

    scheduledPost.status = 'cancelled';
    this.cancelTimer(scheduleId);
    this.saveScheduledPost(scheduledPost);

    return true;
  }

  async cancelAllScheduledPosts(adContentId: string): Promise<number> {
    const scheduledPosts = this.getScheduledPostsForAd(adContentId);
    let cancelledCount = 0;

    for (const scheduledPost of scheduledPosts) {
      if (await this.cancelScheduledPost(scheduledPost.id)) {
        cancelledCount++;
      }
    }

    return cancelledCount;
  }

  getScheduledPosts(adContentId?: string): ScheduledPost[] {
    if (adContentId) {
      return this.getScheduledPostsForAd(adContentId);
    }

    const allPosts: ScheduledPost[] = [];
    this.scheduledPosts.forEach(posts => {
      allPosts.push(...posts);
    });

    return allPosts.sort((a, b) => a.scheduledTime.getTime() - b.scheduledTime.getTime());
  }

  getScheduledPost(scheduleId: string): ScheduledPost | undefined {
    for (const posts of this.scheduledPosts.values()) {
      const post = posts.find(p => p.id === scheduleId);
      if (post) return post;
    }
    return undefined;
  }

  private getScheduledPostsForAd(adContentId: string): ScheduledPost[] {
    const posts = this.scheduledPosts.get(adContentId);
    return posts ? [...posts] : [];
  }

  private scheduleTimer(scheduledPost: ScheduledPost) {
    const delay = Math.max(0, scheduledPost.scheduledTime.getTime() - Date.now());
    
    const timer = setTimeout(() => {
      this.executeScheduledPost(scheduledPost.id);
    }, delay);

    this.timers.set(scheduledPost.id, timer);
  }

  private cancelTimer(scheduleId: string) {
    const timer = this.timers.get(scheduleId);
    if (timer) {
      clearTimeout(timer);
      this.timers.delete(scheduleId);
    }
  }

  private async executeScheduledPost(scheduleId: string) {
    const scheduledPost = this.getScheduledPost(scheduleId);
    if (!scheduledPost || scheduledPost.status !== 'pending') {
      return;
    }

    try {
      scheduledPost.lastAttempt = new Date();
      
      // Simular publicação na plataforma
      const success = await this.publishToPlatform(scheduledPost);
      
      if (success) {
        scheduledPost.status = 'published';
        scheduledPost.publishedAt = new Date();
        console.log(`Post publicado com sucesso: ${scheduleId}`);
      } else {
        throw new Error('Falha na publicação');
      }
      
    } catch (error) {
      console.error(`Erro ao publicar post ${scheduleId}:`, error);
      
      scheduledPost.status = 'failed';
      scheduledPost.errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
      scheduledPost.retryCount++;
      
      // Tentar novamente se não excedeu limite de tentativas
      if (scheduledPost.retryCount < 3) {
        const retryDelay = Math.pow(2, scheduledPost.retryCount) * 60000; // Backoff exponencial
        setTimeout(() => {
          scheduledPost.status = 'pending';
          this.scheduleTimer(scheduledPost);
        }, retryDelay);
      }
    } finally {
      this.saveScheduledPost(scheduledPost);
      this.cancelTimer(scheduleId);
    }
  }

  private async publishToPlatform(scheduledPost: ScheduledPost): Promise<boolean> {
    // Simular publicação em diferentes plataformas
    console.log(`Publicando no ${scheduledPost.platform}:`, scheduledPost);
    
    // Simular delay de publicação
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simular taxa de sucesso de 95%
    return Math.random() > 0.05;
  }

  private loadScheduledPosts() {
    try {
      const stored = localStorage.getItem('scheduledPosts');
      if (stored) {
        const data = JSON.parse(stored);
        for (const [adContentId, posts] of Object.entries(data)) {
          const parsedPosts: ScheduledPost[] = (posts as any[]).map(post => ({
            ...post,
            scheduledTime: new Date(post.scheduledTime),
            lastAttempt: post.lastAttempt ? new Date(post.lastAttempt) : undefined,
            publishedAt: post.publishedAt ? new Date(post.publishedAt) : undefined
          }));
          this.scheduledPosts.set(adContentId, parsedPosts);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar posts agendados:', error);
    }
  }

  private saveScheduledPost(scheduledPost: ScheduledPost) {
    const adContentId = scheduledPost.adContentId;
    const posts = this.scheduledPosts.get(adContentId) || [];
    
    const existingIndex = posts.findIndex(p => p.id === scheduledPost.id);
    
    if (existingIndex >= 0) {
      posts[existingIndex] = scheduledPost;
    } else {
      posts.push(scheduledPost);
    }
    
    this.scheduledPosts.set(adContentId, posts);
    this.persistScheduledPosts();
  }

  private persistScheduledPosts() {
    try {
      const data: Record<string, ScheduledPost[]> = {};
      this.scheduledPosts.forEach((posts, adContentId) => {
        data[adContentId] = posts;
      });
      localStorage.setItem('scheduledPosts', JSON.stringify(data));
    } catch (error) {
      console.error('Erro ao salvar posts agendados:', error);
    }
  }

  private startPendingTimers() {
    const allPosts = this.getScheduledPosts();
    const now = Date.now();
    
    for (const scheduledPost of allPosts) {
      if (scheduledPost.status === 'pending' && scheduledPost.scheduledTime.getTime() > now) {
        this.scheduleTimer(scheduledPost);
      }
    }
  }

  private cleanupOldPosts() {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - 30); // 30 dias atrás
    
    let cleanedCount = 0;
    this.scheduledPosts.forEach((posts, adContentId) => {
      const filteredPosts = posts.filter(post => {
        if (post.scheduledTime > cutoffDate || post.status === 'pending') {
          return true;
        }
        
        // Cancelar timer se existir
        this.cancelTimer(post.id);
        cleanedCount++;
        return false;
      });
      
      this.scheduledPosts.set(adContentId, filteredPosts);
    });
    
    if (cleanedCount > 0) {
      console.log(`Limpeza automática: ${cleanedCount} posts antigos removidos`);
      this.persistScheduledPosts();
    }
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  // Métodos de configuração e utilitários

  async createRecurringSchedule(adContent: AdContent, config: ScheduleConfig): Promise<string[]> {
    const scheduleIds: string[] = [];
    const { recurrence, frequency, scheduledDate } = config;
    
    let currentDate = new Date(scheduledDate);
    const maxPosts = 52; // Máximo de 52 posts (1 por semana por 1 ano)
    
    for (let i = 0; i < maxPosts; i++) {
      const scheduleId = await this.schedulePost(adContent, {
        ...config,
        scheduledDate: new Date(currentDate),
        id: this.generateId()
      });
      
      scheduleIds.push(scheduleId);
      
      // Calcular próxima data
      switch (recurrence) {
        case 'daily':
          currentDate.setDate(currentDate.getDate() + (frequency || 1));
          break;
        case 'weekly':
          currentDate.setDate(currentDate.getDate() + 7 * (frequency || 1));
          break;
        case 'monthly':
          currentDate.setMonth(currentDate.getMonth() + (frequency || 1));
          break;
        default:
          break;
      }
    }
    
    return scheduleIds;
  }

  getSchedulingStats(): {
    total: number;
    pending: number;
    published: number;
    failed: number;
    cancelled: number;
  } {
    const allPosts = this.getScheduledPosts();
    
    return {
      total: allPosts.length,
      pending: allPosts.filter(p => p.status === 'pending').length,
      published: allPosts.filter(p => p.status === 'published').length,
      failed: allPosts.filter(p => p.status === 'failed').length,
      cancelled: allPosts.filter(p => p.status === 'cancelled').length
    };
  }
}

export const schedulingService = new SchedulingService();