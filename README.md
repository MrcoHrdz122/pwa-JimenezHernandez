# PWA Test - Desarrollo Web Profesional

**Alumno:** Jimenez Hernandez Marco Antonio  
**Materia:** Aplicaciones Web Progresivas  
**Institución:** Universidad Tecnológica de Tijuana  
**Docente:** Miguel Cardona  

---

# Descripción del Proyecto

Este proyecto consiste en el desarrollo y despliegue de una Aplicación Web Progresiva (PWA) utilizando React, Vite y TypeScript.

La aplicación demuestra persistencia de datos en el navegador, funcionamiento offline y capacidad de instalación como aplicación nativa.

---

# 1. Web App Manifest

El archivo `manifest.json` permite que la aplicación sea instalable en dispositivos móviles y de escritorio. Define cómo la aplicación es presentada al usuario y cómo se comporta cuando se instala.

## Propiedades clave

### theme_color
Define el color de la barra superior del navegador y de la interfaz del sistema operativo al abrir la aplicación.

### background_color
Establece el color de fondo del splash screen mientras la aplicación carga.

### display
- `standalone`: la aplicación se muestra sin interfaz del navegador.  
- Permite una experiencia similar a una aplicación nativa.

### icons
Conjunto de iconos en distintas resoluciones (comúnmente 192x192 y 512x512) utilizados para:
- instalación de la app  
- pantalla de inicio  
- splash screen  

### start_url
Define la URL de inicio al abrir la aplicación instalada.

---

# 2. Service Worker

El Service Worker es un script que se ejecuta en segundo plano y actúa como proxy de red entre la aplicación, el navegador y el servidor.

No tiene acceso directo al DOM y se comunica mediante eventos y mensajes.

## Registro

Se registra desde el archivo principal de JavaScript para habilitar funcionalidades offline y de caché.

## Ciclo de vida

### Installation
Durante esta fase se almacenan en caché los archivos estáticos esenciales (App Shell).

### Activation
Permite eliminar cachés antiguos y mantener solo los vigentes.

### Fetch
Intercepta solicitudes de red y decide si responder desde la caché o desde la red.

## Proxy de red
El Service Worker puede interceptar solicitudes y responder sin contactar al servidor, permitiendo funcionamiento offline.

---

# 3. Estrategias de Caching

## Cache First
- Busca primero en caché.  
- Respuesta rápida.  
- Riesgo de contenido desactualizado.

## Network First
- Intenta primero desde la red.  
- Garantiza datos actualizados.  
- Depende de conexión.

## Stale-While-Revalidate
- Devuelve contenido desde caché inmediatamente.  
- Actualiza en segundo plano.  
- Balance entre rendimiento y actualización.

---

# 4. Seguridad y TLS

HTTPS es obligatorio para las PWA debido a que:

- Los Service Workers solo funcionan en contextos seguros.  
- Protege contra ataques Man-in-the-Middle.  
- Permite la instalación de la aplicación.

Sin certificado SSL válido:
- no aparece el install prompt  
- el navegador bloquea funcionalidades PWA  
- no se considera una PWA completa  

---

# Stack Tecnológico

- React  
- Vite  
- TypeScript  
- Docker  
- Nginx  

---

# Despliegue

La aplicación fue contenedorizada utilizando Docker y servida mediante Nginx.

Se configuró HTTPS para habilitar las características de PWA y cumplir con los requisitos de seguridad.

---

# Funcionalidades PWA

- Aplicación instalable  
- Funcionamiento offline  
- Manifest válido  
- Service Worker activo  
- Persistencia de datos con almacenamiento local  

---

# Evidencias

Se incluyen capturas de pantalla de Lighthouse mostrando:

- Cumplimiento de criterios PWA  
- Instalabilidad  
- Soporte offline  

---

# Repositorio

Enlace al repositorio GitHub:  
https://github.com/MrcoHrdz122/pwa-JimenezHernandez.git

---

# Conclusión

La implementación de una PWA requiere la integración de tecnologías frontend, almacenamiento local, service workers y configuración de servidor seguro.

El uso de Docker facilita la portabilidad y el despliegue consistente de la aplicación en distintos entornos.
