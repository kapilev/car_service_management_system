# Car Service Management System (CSMS) - Django Backend Implementation Plan

This document outlines a detailed, step-by-step plan for implementing the CSMS backend using **Django** and **Django REST Framework (DRF)**, connected to a **MySQL** database.

---

## Phase 1: Project Setup and Environment Configuration

### 1.1 Initialize the Environment
1. **Create a Virtual Environment**:
   ```bash
   python -m venv venv
   venv\Scripts\activate
   ```
2. **Install Required Packages**:
   ```bash
   pip install django djangorestframework mysqlclient django-cors-headers
   ```
   *(Note: `mysqlclient` requires MySQL build tools on Windows. Alternatively, use `pymysql`.)*

### 1.2 Create the Django Project & Apps
1. **Initialize the Project**:
   ```bash
   django-admin startproject csms_backend .
   ```
2. **Create Modular Apps**:
   ```bash
   python manage.py startapp accounts
   python manage.py startapp vehicles
   python manage.py startapp services
   ```
3. **Register Apps & Packages**:
   Add `rest_framework`, `corsheaders`, and your newly created apps (`accounts`, `vehicles`, `services`) to `INSTALLED_APPS` in `csms_backend/settings.py`.

### 1.3 Database Configuration (MySQL)
1. In `settings.py`, replace the default SQLite configuration with your MySQL credentials:
   ```python
   DATABASES = {
       'default': {
           'ENGINE': 'django.db.backends.mysql',
           'NAME': 'csms_db',
           'USER': 'root',
           'PASSWORD': 'your_password',
           'HOST': 'localhost',
           'PORT': '3306',
       }
   }
   ```
2. Ensure you have created the `csms_db` database in your MySQL server.

---

## Phase 2: Database Models Design

### 2.1 Users Table (`accounts/models.py`)
Since you need Custom Roles (Administrator, Customer), extend Django's `AbstractUser`:
* **Fields**: `name`, `email` (use as unique identifier), `phone`, `role` (choices: 'ADMIN', 'CUSTOMER').
* Update `AUTH_USER_MODEL = 'accounts.CustomUser'` in `settings.py`.

### 2.2 Cars Table (`vehicles/models.py`)
* **Fields**: `car_model`, `car_brand`, `car_number` (unique).
* **Relationships**: `user` (ForeignKey to `accounts.CustomUser` - one user can have multiple cars).

### 2.3 Service Requests Table (`services/models.py`)
* **Fields**: `service_type`, `request_date`, `status` (choices: 'PENDING', 'IN_PROGRESS', 'COMPLETED', 'REJECTED').
* **Relationships**: `user` (ForeignKey to `accounts.CustomUser`), `car` (ForeignKey to `vehicles.Car`).

---

## Phase 3: REST API Development (Serializers & Views)

### 3.1 Serializers
Create `serializers.py` in each app to convert database models to JSON.
* **Accounts**: `UserSerializer`, `RegisterSerializer`.
* **Vehicles**: `CarSerializer`.
* **Services**: `ServiceRequestSerializer`.

### 3.2 Views and Business Logic (Controllers)
Use DRF's `ModelViewSet` or `APIView` for routing.

**Accounts App**:
* `POST /api/auth/register/` - Customer registration.
* `POST /api/auth/login/` - Login (Use DRF Authtoken or SimpleJWT for token-based authentication).
* `GET /api/users/` - Admin only: View and edit customer details.

**Vehicles App**:
* `POST /api/cars/` - Add car details (Customer).
* `GET /api/cars/` - View owned cars (Customer).

**Services App**:
* `POST /api/services/` - Request a service (Customer).
* `GET /api/services/` - View service status (Customer sees own, Admin sees all).
* `PATCH /api/services/<id>/` - Update service status (Admin only).
* `GET /api/services/?status=PENDING` - Filter service requests (Admin).

---

## Phase 4: Authentication & Permissions

1. **Token Authentication**: Configure JWT or standard Token authentication in DRF.
2. **Role-Based Access Control**:
   * Create custom permission classes in `permissions.py`.
   * `IsAdminRole`: Only users with `role='ADMIN'` can access/modify.
   * `IsCustomerRole`: Only users with `role='CUSTOMER'` can create requests.
   * Apply these permissions to your Views to ensure security.

---

## Phase 5: Routing (URLs)

1. Connect your views to URLs in each app's `urls.py`.
2. Include the app URLs in the main `csms_backend/urls.py` file:
   ```python
   path('api/auth/', include('accounts.urls')),
   path('api/vehicles/', include('vehicles.urls')),
   path('api/services/', include('services.urls')),
   ```

---

## Phase 6: Testing and Integration

1. **Migrations**: 
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```
2. **Create Superuser (Initial Admin)**:
   ```bash
   python manage.py createsuperuser
   ```
3. **Run Server**:
   ```bash
   python manage.py runserver
   ```
4. **Postman Testing**:
   * Create a Postman Workspace.
   * Test Registration and Login to receive an Auth Token.
   * Attach the token as a `Bearer <token>` in the Authorization header to test protected endpoints (adding cars, viewing service status).

---

## Final Step: Converting to PDF
To use this as a PDF:
1. Right-click this document or open it in a Markdown viewer.
2. Select **"Print"** (Ctrl+P / Cmd+P).
3. Change the destination to **"Save as PDF"**.
