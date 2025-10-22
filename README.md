# 🐾 Framework de Pruebas API Pet Store

## 📋 Descripción
Framework de automatización para pruebas de API REST del Pet Store, implementando operaciones CRUD utilizando Cypress con Cucumber para un enfoque BDD.

## ⭐ Características Principales
- Pruebas completas de operaciones CRUD para endpoints de mascotas
- Escenarios BDD escritos en sintaxis Gherkin
- Generación aleatoria de datos de prueba
- Manejo personalizado de respuestas API
- Reportes detallados de pruebas

## 🛠️ Tecnologías Utilizadas
- ![Cypress](https://img.shields.io/badge/Cypress-15.5.0-04C38E)
- ![Cucumber](https://img.shields.io/badge/Cucumber-Latest-brightgreen)
- ![Node.js](https://img.shields.io/badge/Node.js->=16.0.0-339933)
- ![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E)

## 📦 Prerequisitos
- Node.js (versión 16.0.0 o superior)
- npm (administrador de paquetes de Node.js)
- Git

## 💻 Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/matiasmurua1/pets-crudd.git
cd pets-crudd
```

2. Instalar dependencias:
```bash
npm install
```

## ▶️ Ejecución de Pruebas

```bash
# Abrir Cypress Test Runner
npm run test:open

# Ejecutar pruebas en modo headless
npm run test:api

# Generar reporte
npm run test:report

# Limpiar reportes y screenshots
npm run clean
```

## 📁 Estructura del Proyecto
```
pets-crudd/
├── cypress/
│   ├── features/        # Archivos .feature con escenarios BDD
│   ├── services/        # Clases de servicios API
│   ├── step_definitions/# Definiciones de pasos de Cucumber
│   └── support/         # Archivos de soporte y comandos
├── .cypress-cucumber-preprocessorrc.json
├── cypress.config.js
└── package.json
```

## 📝 Ejemplo de Feature

```gherkin
Feature: CRUD de Mascotas en Pet Store API

  Scenario: Crear una nueva mascota
    When agrego una nueva mascota
    When el usuario recibe una respuesta del sistema "responsePostPets"
    Then valido que la mascota se haya creado correctamente

  Scenario: Actualizar una mascota existente
    Given existe una mascota creada previamente
    When actualizo los datos de la mascota
    When el usuario recibe una respuesta del sistema "responseUpdatePets"
    Then valido que la mascota se haya actualizado correctamente
```

## 📊 Reportes
Los resultados de las pruebas se generan usando Mochawesome reporter.
Ubicación de reportes:
```
cypress/reports/
```

## 🤝 Contribuciones
1. Haz un Fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Realiza tus cambios y commit (`git commit -m 'Add: nueva característica'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 👤 Autor
**Matias Murua**
- Email: murua.matias.96@gmail.com
- GitHub: [@tu-usuario](https://github.com/tu-usuario)
