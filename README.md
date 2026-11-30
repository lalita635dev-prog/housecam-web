# 📹 HouseCam

### Tu espacio, siempre a la vista.

**HouseCam** es un sistema de videovigilancia que permite transformar teléfonos móviles, tablets y webcams en cámaras de monitoreo, utilizando transmisión de video en tiempo real.

La plataforma centraliza la administración de dispositivos y usuarios, ofreciendo acceso controlado a las cámaras mediante permisos individuales.

Su objetivo es brindar una solución de monitoreo flexible, accesible y adaptable a diferentes necesidades, aprovechando los dispositivos que ya tenemos.

---

## ✨ Características principales

- 📡 **Video en tiempo real:** transmisión de video mediante tecnología WebRTC.
- 📱 **Múltiples dispositivos:** utiliza teléfonos, tablets y webcams como cámaras de vigilancia.
- 👁️ **Monitoreo remoto:** accede a las cámaras autorizadas desde dispositivos visualizadores.
- 🖥️ **Panel de administración:** administra cámaras, usuarios y permisos desde un único lugar.
- 🔐 **Acceso controlado:** cada visualizador puede acceder únicamente a las cámaras que tiene autorizadas.
- 🎯 **Detección de movimiento:** identifica movimientos en las transmisiones y genera alertas.
- 🔔 **Notificaciones:** permite habilitar notificaciones del navegador para recibir alertas.
- 🔄 **Vistas previas:** consulta las cámaras disponibles directamente desde el panel de monitoreo.
- 📲 **Aplicación instalable:** funciona como Progressive Web App (PWA), permitiendo instalarla en dispositivos compatibles.

---

## 👥 Roles de acceso

HouseCam organiza el funcionamiento de la plataforma mediante tres tipos de acceso:

### 🛠️ Administrador

Tiene el control general de la plataforma.

- Crear, configurar y eliminar cámaras.
- Crear y administrar cuentas de visualizadores.
- Habilitar y deshabilitar dispositivos y usuarios.
- Asignar permisos individuales de acceso a las cámaras.
- Consultar el estado de conexión de los dispositivos.
- Gestionar la configuración de las cámaras.

### 👁️ Visualizador

Permite consultar las transmisiones de las cámaras autorizadas.

- Visualizar cámaras en tiempo real.
- Consultar vistas previas.
- Acceder únicamente a los dispositivos habilitados para su cuenta.
- Recibir alertas de movimiento.
- Habilitar notificaciones del navegador.

### 📷 Dispositivo cámara

Es un dispositivo independiente que funciona como fuente de video.

- Iniciar sesión mediante nombre y contraseña.
- Transmitir video en tiempo real.
- Utilizar la cámara de teléfonos, tablets o webcams compatibles.
- Aplicar la configuración administrada desde el panel correspondiente.

---

## ⚙️ ¿Cómo funciona?

HouseCam utiliza una arquitectura cliente-servidor que permite conectar dispositivos cámara con usuarios visualizadores de forma controlada.

1. **Administración:** se crean las cámaras y las cuentas de visualizadores.
2. **Configuración:** se asignan permisos para determinar qué cámaras puede consultar cada usuario.
3. **Conexión:** los dispositivos cámara inician sesión y establecen sus conexiones.
4. **Transmisión:** WebRTC permite enviar video en tiempo real.
5. **Monitoreo:** los visualizadores acceden a las cámaras autorizadas y pueden consultar sus vistas previas.

---

## 🧩 Tecnologías utilizadas

| Tecnología | Función |
|---|---|
| Node.js | Entorno de ejecución del backend |
| Express | Servidor HTTP y API |
| WebSocket | Comunicación y señalización |
| WebRTC | Transmisión de video en tiempo real |
| Supabase Auth | Autenticación de usuarios |
| PostgreSQL | Almacenamiento de información |
| bcryptjs | Protección de contraseñas de cámaras |
| HMAC | Firma de tokens de dispositivos |
| HTML5 / CSS3 | Interfaz de usuario |
| JavaScript Vanilla | Lógica del frontend |
| Canvas API | Detección de movimiento |
| PWA | Instalación y experiencia de aplicación |

---

## 🔐 Seguridad y permisos

La seguridad es una parte fundamental de HouseCam.

La plataforma incorpora:

- Autenticación de usuarios mediante Supabase Auth.
- Gestión de roles y estados desde el backend.
- Validación de permisos antes de permitir el acceso a las cámaras.
- Contraseñas de dispositivos protegidas mediante hash bcrypt.
- Tokens de cámara firmados mediante HMAC.
- Validación de identidad y permisos en las conexiones WebSocket.
- Protección de las rutas administrativas.
- Separación entre credenciales públicas y secretos del servidor.

El registro público de cuentas no está habilitado. Los usuarios y dispositivos son administrados desde el panel correspondiente.

---

## 📲 Una plataforma adaptable

HouseCam está desarrollado como una aplicación web progresiva (PWA), lo que permite utilizarlo desde distintos dispositivos y ofrecer una experiencia similar a una aplicación instalada.

Su interfaz se adapta a celulares, tablets y computadoras, facilitando tanto la configuración como el monitoreo.

---

## 🚀 Estado del proyecto

**Versión actual: 7.2.0**

HouseCam cuenta con una arquitectura de administración centralizada, autenticación, permisos individuales, transmisión WebRTC y monitoreo de múltiples dispositivos.

El desarrollo continúa enfocado en mejorar la estabilidad de las conexiones, optimizar los recursos y ampliar las posibilidades de monitoreo.

---

## 🌐 Conocé HouseCam

¿Te interesa implementar HouseCam?

Podés conocer más sobre el proyecto y solicitar información o acceso desde su sitio web: [Housecam-Web](https://lalita635dev-prog.github.io/housecam-web/)

---

## 🤝 Comunidad y colaboraciones

Los proyectos independientes crecen gracias a las personas que comparten ideas, conocimientos y ganas de construir.

- 👥 **Comunidad:** [lalita.dev.ar](https://lalita.dev.ar/)
- 🤝 **Colaboraciones:** [mlperalta.dev.ar/colabora](https://mlperalta.dev.ar/colabora/)

---

## 👨‍💻 Créditos

**HouseCam** fue creado por **Lalita635**.

🌐 Sitio web: [mlperalta.dev.ar](https://mlperalta.dev.ar/)

© Lalita635 — HouseCam. Todos los derechos reservados.