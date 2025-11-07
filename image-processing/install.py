#!/usr/bin/env python3
"""
Script de instalação e configuração do Sistema de Processamento de Imagens
"""

import os
import sys
import subprocess
import json
from pathlib import Path

def print_step(step_num, description):
    """Print formatted step"""
    print(f"\n[{step_num}] {description}")
    print("-" * 50)

def run_command(command, description=""):
    """Execute command and handle errors"""
    print(f"Executing: {command}")
    try:
        result = subprocess.run(command, shell=True, check=True, capture_output=True, text=True)
        print(f"✅ Success: {description}")
        return result
    except subprocess.CalledProcessError as e:
        print(f"❌ Error: {e}")
        print(f"Error output: {e.stderr}")
        return None

def create_directory_structure():
    """Create necessary directories"""
    print_step(1, "Creating Directory Structure")
    
    directories = [
        "backend/storage",
        "backend/storage/properties",
        "backend/storage/watermarks",
        "frontend/dist",
        "logs",
        "temp"
    ]
    
    for directory in directories:
        Path(directory).mkdir(parents=True, exist_ok=True)
        print(f"Created: {directory}")
    
    print("✅ Directory structure created successfully")

def install_backend_dependencies():
    """Install Python dependencies"""
    print_step(2, "Installing Backend Dependencies")
    
    os.chdir("backend")
    
    # Check if virtual environment exists
    if not Path("venv").exists():
        print("Creating virtual environment...")
        run_command("python -m venv venv", "Virtual environment created")
    
    # Activate virtual environment
    print("Activating virtual environment...")
    if os.name == 'nt':  # Windows
        activate_cmd = "backend\\venv\\Scripts\\activate"
        pip_cmd = "backend\\venv\\Scripts\\pip"
    else:  # Unix/Linux/Mac
        activate_cmd = "source backend/venv/bin/activate"
        pip_cmd = "backend/venv/bin/pip"
    
    # Install dependencies
    print("Installing Python packages...")
    result = run_command(f"{pip_cmd} install -r requirements.txt", "Dependencies installed")
    
    os.chdir("..")
    
    if result:
        print("✅ Backend dependencies installed successfully")
    else:
        print("❌ Failed to install backend dependencies")

def install_frontend_dependencies():
    """Install Node.js dependencies"""
    print_step(3, "Installing Frontend Dependencies")
    
    os.chdir("frontend")
    
    # Install npm packages
    result = run_command("npm install", "Node.js dependencies installed")
    
    os.chdir("..")
    
    if result:
        print("✅ Frontend dependencies installed successfully")
    else:
        print("❌ Failed to install frontend dependencies")

def create_config_files():
    """Create configuration files"""
    print_step(4, "Creating Configuration Files")
    
    # Backend environment file
    backend_env = {
        "WATERMARK_PATH": "./watermarks/default_logo.png",
        "STORAGE_PATH": "./storage",
        "API_HOST": "0.0.0.0",
        "API_PORT": "8000",
        "MAX_FILE_SIZE": "10485760",  # 10MB in bytes
        "ALLOWED_EXTENSIONS": ["jpg", "jpeg", "png", "webp"],
        "LOG_LEVEL": "INFO",
        "CORS_ORIGINS": ["http://localhost:3000", "http://127.0.0.1:3000"]
    }
    
    with open("backend/.env", "w") as f:
        for key, value in backend_env.items():
            f.write(f"{key}={value}\n")
    
    print("Created: backend/.env")
    
    # Frontend environment file
    frontend_env = {
        "REACT_APP_API_URL": "http://localhost:8000",
        "REACT_APP_MAX_FILE_SIZE": "10485760",
        "REACT_APP_UPLOAD_TIMEOUT": "30000"
    }
    
    with open("frontend/.env", "w") as f:
        for key, value in frontend_env.items():
            f.write(f"{key}={value}\n")
    
    print("Created: frontend/.env")
    
    # Docker compose file
    docker_compose = {
        "version": "3.8",
        "services": {
            "api": {
                "build": "./backend",
                "ports": ["8000:8000"],
                "volumes": ["./backend/storage:/app/storage"],
                "environment": {
                    "WATERMARK_PATH": "/app/watermarks/default_logo.png",
                    "STORAGE_PATH": "/app/storage",
                    "API_HOST": "0.0.0.0",
                    "API_PORT": "8000"
                },
                "restart": "unless-stopped"
            },
            "frontend": {
                "build": "./frontend",
                "ports": ["3000:80"],
                "depends_on": ["api"],
                "restart": "unless-stopped"
            }
        }
    }
    
    with open("docker-compose.yml", "w") as f:
        json.dump(docker_compose, f, indent=2)
    
    print("Created: docker-compose.yml")
    
    print("✅ Configuration files created successfully")

def create_sample_files():
    """Create sample watermark and test files"""
    print_step(5, "Creating Sample Files")
    
    # Create sample watermark placeholder
    watermark_path = Path("backend/watermarks/default_logo.png")
    if not watermark_path.exists():
        # Create a simple placeholder text file with instructions
        with open("backend/watermarks/PLACEHOLDER.txt", "w") as f:
            f.write("PLACE YOUR REAL ESTATE LOGO HERE\n")
            f.write("File name: default_logo.png\n")
            f.write("Recommended size: 200x200px\n")
            f.write("Format: PNG with transparency\n")
        print("Created watermark placeholder: backend/watermarks/PLACEHOLDER.txt")
    
    # Create sample test image info
    test_info = {
        "sample_images": [
            {
                "filename": "sample_fachada.jpg",
                "description": "Fachada do imóvel",
                "tags": ["exterior", "fachada", "entrada"],
                "platforms": ["instagram", "facebook", "site", "portal"]
            },
            {
                "filename": "sample_sala.jpg",
                "description": "Sala de estar",
                "tags": ["interior", "sala", "estar"],
                "platforms": ["instagram", "site", "portal"]
            }
        ]
    }
    
    with open("examples/sample_images.json", "w") as f:
        json.dump(test_info, f, indent=2, ensure_ascii=False)
    
    print("Created: examples/sample_images.json")
    print("✅ Sample files created successfully")

def create_startup_scripts():
    """Create startup scripts for different platforms"""
    print_step(6, "Creating Startup Scripts")
    
    # Windows batch file
    windows_script = """@echo off
echo Starting Image Processing System...

echo Starting Backend API...
cd backend
call venv\\Scripts\\activate
start /b uvicorn api:app --reload --host 0.0.0.0 --port 8000

echo Starting Frontend...
cd ..\\frontend
start /b npm run dev

echo.
echo System started successfully!
echo Backend API: http://localhost:8000
echo Frontend: http://localhost:3000
echo.
echo Press any key to stop all services...
pause >nul
"""
    
    with open("start_windows.bat", "w") as f:
        f.write(windows_script)
    
    print("Created: start_windows.bat")
    
    # Unix/Linux/Mac shell script
    unix_script = """#!/bin/bash
echo "Starting Image Processing System..."

echo "Starting Backend API..."
cd backend
source venv/bin/activate
uvicorn api:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

echo "Starting Frontend..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo ""
echo "System started successfully!"
echo "Backend API: http://localhost:8000"
echo "Frontend: http://localhost:3000"
echo ""
echo "To stop the system, run: ./stop_system.sh"

# Wait for user interrupt
wait $BACKEND_PID $FRONTEND_PID
"""
    
    with open("start_unix.sh", "w") as f:
        f.write(unix_script)
    
    # Make script executable
    os.chmod("start_unix.sh", 0o755)
    
    # Stop script
    stop_script = """#!/bin/bash
echo "Stopping Image Processing System..."

# Kill processes
pkill -f "uvicorn"
pkill -f "npm run dev"

echo "System stopped successfully!"
"""
    
    with open("stop_system.sh", "w") as f:
        f.write(stop_script)
    
    os.chmod("stop_system.sh", 0o755)
    
    print("Created: start_unix.sh")
    print("Created: stop_system.sh")
    print("✅ Startup scripts created successfully")

def print_final_instructions():
    """Print final setup instructions"""
    print_step(7, "Setup Complete!")
    
    print("🎉 INSTALAÇÃO CONCLUÍDA COM SUCESSO!")
    print("\n📋 PRÓXIMOS PASSOS:")
    print("\n1. Adicione seu logo da imobiliária:")
    print("   📁 backend/watermarks/default_logo.png")
    print("   💡 Recomendado: 200x200px, PNG com transparência")
    
    print("\n2. Inicie o sistema:")
    if os.name == 'nt':
        print("   🪟 Windows: execute 'start_windows.bat'")
        print("   🐍 Python: cd backend && venv\\Scripts\\activate && uvicorn api:app --reload --host 0.0.0.0 --port 8000")
        print("   ⚛️  Frontend: cd frontend && npm run dev")
    else:
        print("   🐧 Unix/Linux/Mac: execute './start_unix.sh'")
        print("   🐍 Python: cd backend && source venv/bin/activate && uvicorn api:app --reload --host 0.0.0.0 --port 8000")
        print("   ⚛️  Frontend: cd frontend && npm run dev")
    
    print("\n3. Acesse a aplicação:")
    print("   🌐 Frontend: http://localhost:3000")
    print("   🔌 API: http://localhost:8000")
    print("   📚 API Docs: http://localhost:8000/docs")
    
    print("\n4. Teste o sistema:")
    print("   📄 Execute: python examples/uso_completo.py")
    print("   🧪 Teste com imagens de exemplo")
    
    print("\n5. Documentação:")
    print("   📖 README: docs/README.md")
    print("   💻 Exemplos: examples/")
    
    print("\n🔧 CONFIGURAÇÕES AVANÇADAS:")
    print("   • Editar plataformas: backend/image_processor.py (platform_configs)")
    print("   • Configurar marca d'água: backend/.env")
    print("   • Personalizar API: backend/api.py")
    
    print("\n🐳 DEPLOY COM DOCKER:")
    print("   docker-compose up --build")
    
    print("\n" + "="*60)
    print("🚀 SISTEMA PRONTO PARA USO!")
    print("Desenvolvido especialmente para imobiliárias ❤️")

def main():
    """Main installation function"""
    print("🎯 INSTALAÇÃO DO SISTEMA DE PROCESSAMENTO DE IMAGENS")
    print("="*60)
    print("Este script irá configurar todo o ambiente automaticamente.")
    
    response = input("\nContinuar com a instalação? (y/N): ").strip().lower()
    if response not in ['y', 'yes', 's', 'sim']:
        print("❌ Instalação cancelada.")
        return
    
    try:
        create_directory_structure()
        install_backend_dependencies()
        install_frontend_dependencies()
        create_config_files()
        create_sample_files()
        create_startup_scripts()
        print_final_instructions()
        
    except KeyboardInterrupt:
        print("\n\n❌ Instalação interrompida pelo usuário.")
    except Exception as e:
        print(f"\n❌ Erro durante a instalação: {e}")
        print("Por favor, execute novamente ou verifique os logs.")

if __name__ == "__main__":
    main()