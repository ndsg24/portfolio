# Seguridad de danisilva.dev

El alcance es el portfolio público, su compilación y la entrega por GitHub Pages y Cloudflare. El [OWASP Top 10 de 2025](https://owasp.org/Top10/2025/) clasifica riesgos. Esta revisión de código, configuración y pruebas funcionales no certifica la ausencia de vulnerabilidades.

| Categoría | Control y verificación | Límite |
| --- | --- | --- |
| A01 Control de acceso | Solo se publica `dist`. El trabajo de compilación tiene lectura. Solo el despliegue de main recibe permisos de Pages y OIDC. | No hay datos privados ni rutas de usuario. Quienes pueden modificar main pueden cambiar el sitio. |
| A02 Configuración | Servidores locales en loopback, política de contenido restrictiva, bloqueo de marcos, permisos y tipos MIME. | Las cabeceras dependen de la regla de Cloudflare. |
| A03 Cadena de suministro | Versiones directas exactas, lockfile, instalación sin scripts, auditoría desde nivel moderado y Dependabot. | El catálogo de avisos cambia. Revisar los PR antes de fusionarlos. |
| A04 Criptografía | HTTPS obligatorio, TLS estricto al origen, HSTS en el dominio. El navegador valida el certificado. | Vigilar la renovación de los certificados de ambos proveedores. |
| A05 Inyección | React escapa el texto. El JSON-LD se genera con datos locales y escapa el signo menor que. Idioma y paleta se validan contra listas cerradas. | La política de scripts permite el origen propio y la ruta de métricas de Cloudflare con integridad SRI. Revisarla si se añade contenido externo. |
| A06 Diseño | Sitio estático sin formularios, API privada ni claves en el navegador. Solo se guardan preferencias locales. | Reevaluar al incorporar entradas o servicios nuevos. |
| A07 Autenticación | El portfolio no autentica usuarios ni mantiene sesiones. | La gestión de usuarios y MFA de las cuentas de administración queda fuera de esta revisión. |
| A08 Integridad | Actions fijadas por SHA, comprobación del lockfile con npm ci y pruebas antes de publicar. | Las protecciones del repositorio y la revisión humana siguen siendo importantes. |
| A09 Registro y alertas | El workflow diario comprueba disponibilidad, TLS, cabeceras y dependencias. Los fallos quedan en GitHub Actions. Revisar también Security Events en Cloudflare. | Las notificaciones dependen de la configuración de GitHub. No se recopilan sesiones de visitantes. |
| A10 Excepciones | HTML legible sin JS, recuperación del documento ante errores de React, preferencias opcionales y espera acotada de fragmentos. | Las pruebas simulan almacenamiento bloqueado y un módulo no disponible. |

## Operación

Ejecutar `npm run build`, `npm test`, `npm audit` y `npm run check:site`. El último comando comprueba el dominio publicado. Las cabeceras de `scripts/securityHeaders.json` se usan en la vista previa y deben coincidir con la regla de modificación de respuestas en Cloudflare para el dominio raíz y www. GitHub Pages no aplica ese archivo directamente.

Si falla el control diario, revisar el paso afectado en Actions, comparar el último despliegue con las reglas de Cloudflare y volver a ejecutar el control tras corregir la causa. Para retirar una publicación defectuosa, revertir el cambio mediante un nuevo commit y verificar el despliegue. Si se sospecha exposición de una credencial, revocarla en el proveedor y revisar el historial de acceso antes de emitir una nueva.
