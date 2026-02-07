# Gestión de Pólizas

## Descripción
Sistema web para la gestión de pólizas con funcionalidades de:

- Visualización y listado de pólizas
- Edición de pólizas mediante modales
- Filtrado por empresa, rango de fechas y moneda
- Gestión de bancos asociados a las pólizas

El proyecto utiliza **Angular 20** en el frontend y **Node.js + TypeScript con NestJS** en el backend, con un enfoque de servicios RESTful.

---

## Tecnologías usadas

| Capa       | Tecnología                                   |
|------------|---------------------------------------------|
| Frontend   | Angular 20, TypeScript, TailwindCSS, CDK Dialog |
| Backend    | Node.js, TypeScript, NestJS                |
| Base de datos | MySQL                                     |
| Gestión de estado | Angular Services (HTTPClient)         |

---

## Ejecución del proyecto

### Backend NestJS

```bash
# Abrir terminal en la carpeta del backend
cd backend-poliza

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run start:dev
```

- Servidor disponible en `http://localhost:3000`  
- Endpoints principales:
  - `GET /polizas` - Lista todas las pólizas  
  - `POST /polizas` - Crear nueva póliza  
  - `PUT /polizas/:id` - Actualizar póliza existente  
  - `GET /bancos` - Lista de bancos

---

### Frontend Angular

```bash
# Abrir terminal en la carpeta del frontend
cd frontend-poliza

# Instalar dependencias
npm install

# Ejecutar la aplicación y abrir en el navegador
ng serve -o
```

- Por defecto corre en `http://localhost:4200`  
- Consume los endpoints del backend configurados en `PolizaService`

---

## Decisiones Técnicas

1. **NestJS en Backend:**
   - Arquitectura modular y escalable.
   - Uso de controladores, servicios y DTOs para separar responsabilidades.

2. **Angular 20 con CDK Dialog:**
   - Modales con `DialogRef` para controlar apertura y cierre de forma tipada.
   - Los cambios del modal se reflejan correctamente en la lista de pólizas.

3. **Merge de objetos al actualizar pólizas:**
```ts
const updatedPoliza = { ...originalPoliza, ...datosModal };
```
   - Evita sobrescribir campos no editados, como `banco` o `id`.

4. **Select de bancos con objetos complejos:**
```html
<select [(ngModel)]="data.banco" [compareWith]="compareBanco">
  <option *ngFor="let b of bancos" [ngValue]="b">{{ b.nombre }}</option>
</select>
```
```ts
compareBanco(b1: any, b2: any) {
  return b1 && b2 ? b1.id === b2.id : b1 === b2;
}
```
   - Garantiza que se seleccione correctamente el banco existente aunque la referencia del objeto sea distinta.

5. **TailwindCSS:**
   - Para estilos rápidos, responsivos y consistentes en tablas y modales.

6. **Servicios centralizados:**
   - `PolizaService` maneja toda la carga, actualización y filtrado de pólizas.
   - Mantiene el estado consistente entre componentes.

7. **Validación mínima en modales:**
   - Se previene guardar pólizas con campos obligatorios incompletos (`numeroDocumento` y `importe`).

---

## Notas

- El backend está preparado para conectarse a **MySQL**, pero puede adaptarse a otra base de datos sin cambiar la arquitectura.
- Los filtros (empresa, rango de fechas, moneda) se implementan en `PolizaService` para centralizar la lógica.
- El modal garantiza consistencia de datos y evita pérdida de información no modificada.
- Se recomienda usar `compareWith` para todos los selects que manejen objetos complejos.
- El proyecto está pensado para ser escalable, con separaciones claras entre frontend, backend y servicios.

---

## Comandos útiles

```bash
# Backend
npm run start:dev          # Ejecutar backend en modo desarrollo
npm run build              # Compilar backend
npm run start              # Ejecutar backend compilado

# Frontend
ng serve -o                # Ejecutar frontend y abrir navegador
ng build                   # Construir frontend para producción
```

---

## Contacto / Soporte

- Cualquier duda sobre el proyecto puede consultarse con el desarrollador responsable del repositorio.# Gestión de Pólizas

## Descripción
Sistema web para la gestión de pólizas con funcionalidades de:

- Visualización y listado de pólizas
- Edición de pólizas mediante modales
- Filtrado por empresa, rango de fechas y moneda
- Gestión de bancos asociados a las pólizas

El proyecto utiliza **Angular 20** en el frontend y **Node.js + TypeScript con NestJS** en el backend, con un enfoque de servicios RESTful.

---

## Tecnologías usadas

| Capa       | Tecnología                                   |
|------------|---------------------------------------------|
| Frontend   | Angular 20, TypeScript, TailwindCSS, CDK Dialog |
| Backend    | Node.js, TypeScript, NestJS                |
| Base de datos | MySQL                                     |
| Gestión de estado | Angular Services (HTTPClient)         |

---

## Ejecución del proyecto

### Backend NestJS

```bash
# Abrir terminal en la carpeta del backend
cd backend-poliza

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run start:dev
```

- Servidor disponible en `http://localhost:3000`  
- Endpoints principales:
  - `GET /polizas` - Lista todas las pólizas  
  - `POST /polizas` - Crear nueva póliza  
  - `PUT /polizas/:id` - Actualizar póliza existente  
  - `GET /bancos` - Lista de bancos

---

### Frontend Angular

```bash
# Abrir terminal en la carpeta del frontend
cd frontend-poliza

# Instalar dependencias
npm install

# Ejecutar la aplicación y abrir en el navegador
ng serve -o
```

- Por defecto corre en `http://localhost:4200`  
- Consume los endpoints del backend configurados en `PolizaService`

---

## Decisiones Técnicas

1. **NestJS en Backend:**
   - Arquitectura modular y escalable.
   - Uso de controladores, servicios y DTOs para separar responsabilidades.

2. **Angular 20 con CDK Dialog:**
   - Modales con `DialogRef` para controlar apertura y cierre de forma tipada.
   - Los cambios del modal se reflejan correctamente en la lista de pólizas.

3. **Merge de objetos al actualizar pólizas:**
```ts
const updatedPoliza = { ...originalPoliza, ...datosModal };
```
   - Evita sobrescribir campos no editados, como `banco` o `id`.

4. **Select de bancos con objetos complejos:**
```html
<select [(ngModel)]="data.banco" [compareWith]="compareBanco">
  <option *ngFor="let b of bancos" [ngValue]="b">{{ b.nombre }}</option>
</select>
```
```ts
compareBanco(b1: any, b2: any) {
  return b1 && b2 ? b1.id === b2.id : b1 === b2;
}
```
   - Garantiza que se seleccione correctamente el banco existente aunque la referencia del objeto sea distinta.

5. **TailwindCSS:**
   - Para estilos rápidos, responsivos y consistentes en tablas y modales.

6. **Servicios centralizados:**
   - `PolizaService` maneja toda la carga, actualización y filtrado de pólizas.
   - Mantiene el estado consistente entre componentes.

7. **Validación mínima en modales:**
   - Se previene guardar pólizas con campos obligatorios incompletos (`numeroDocumento` y `importe`).

---

## Notas

- El backend está preparado para conectarse a **MySQL**, pero puede adaptarse a otra base de datos sin cambiar la arquitectura.
- Los filtros (empresa, rango de fechas, moneda) se implementan en `PolizaService` para centralizar la lógica.
- El modal garantiza consistencia de datos y evita pérdida de información no modificada.
- Se recomienda usar `compareWith` para todos los selects que manejen objetos complejos.
- El proyecto está pensado para ser escalable, con separaciones claras entre frontend, backend y servicios.

---

## Comandos útiles

```bash
# Backend
npm run start:dev          # Ejecutar backend en modo desarrollo
npm run build              # Compilar backend
npm run start              # Ejecutar backend compilado

# Frontend
ng serve -o                # Ejecutar frontend y abrir navegador
ng build                   # Construir frontend para producción
```

---

## Contacto / Soporte

- Cualquier duda sobre el proyecto puede consultarse con el desarrollador responsable del repositorio.