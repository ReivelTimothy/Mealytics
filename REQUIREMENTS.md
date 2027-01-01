# Mealytics — Project Requirements

Dokumen acuan pengembangan Mealytics yang mencakup kebutuhan teknis, konvensi Git, arsitektur aplikasi, dan daftar pekerjaan tim.

## Daftar Isi

- [1. Software Requirements](#1-software-requirements)
- [2. Technology Stack](#2-technology-stack)
- [3. Git & GitHub Conventions](#3-git--github-conventions)
- [4. Application Architecture](#4-application-architecture)
- [5. Development Roadmap](#5-development-roadmap)

---

## 1. Software Requirements

Pastikan setiap anggota tim menggunakan lingkungan pengembangan yang kompatibel.

| Software | Requirement |
| --- | --- |
| Node.js | 24 LTS |
| npm | 11.x |
| Git | Versi kompatibel |

## 2. Technology Stack

### Frontend

| Komponen | Teknologi |
| --- | --- |
| Framework | React |
| Build tool | Vite |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Routing | React Router |
| HTTP client | Axios |

### Backend & Database

| Komponen | Teknologi |
| --- | --- |
| Backend | Express.js |
| Runtime | Node.js 24 LTS |
| Language | TypeScript |
| Database | PostgreSQL |
| Database hosting | Supabase |
| ORM | Prisma 7.10.1 |
| PostgreSQL driver | `pg` + Prisma Adapter |
| Validation | Manual validation |
| Recommendation algorithm | DFS + Backtracking + Pruning |

### Development & Testing

| Komponen | Teknologi |
| --- | --- |
| Package management | npm Workspaces |
| Testing | Vitest + Supertest |
| API testing | Postman |
| Version control | Git |
| Collaboration | GitHub |
| AI development | Codex + Agent Skills |

### Deployment

| Komponen | Platform | Status |
| --- | --- | --- |
| Frontend deployment | Vercel | Usulan |
| Backend deployment | Render | Usulan |

> **Catatan:** Struktur frontend dan kebutuhan library tambahan masih dapat disesuaikan berdasarkan kebutuhan pengembangan. Vercel dan Render belum merupakan keputusan final.

---

## 3. Git & GitHub Conventions

### 3.1. Commit Message Convention

Gunakan format commit berikut:

```text
<type>: <description>
```

| Type | Kegunaan | Contoh |
| --- | --- | --- |
| `feat` | Menambah fitur | `feat: add login page` |
| `fix` | Memperbaiki bug | `fix: handle invalid budget` |
| `refactor` | Mengubah struktur kode tanpa mengubah fungsi | `refactor: simplify service logic` |
| `style` | Mengubah format kode tanpa mengubah logika | `style: fix indentation` |
| `docs` | Menambah atau mengubah dokumentasi | `docs: update setup guide` |
| `test` | Menambah atau memperbaiki testing | `test: add backtracking tests` |
| `chore` | Maintenance dan konfigurasi project | `chore: initialize project` |
| `perf` | Meningkatkan performa | `perf: optimize backtracking search` |
| `build` | Mengubah build system atau dependency | `build: update Vite configuration` |
| `ci` | Mengubah CI/CD | `ci: add GitHub Actions workflow` |
| `revert` | Mengembalikan perubahan commit | `revert: remove recommendation update` |

### 3.2. Branch Naming Convention

| Branch | Fungsi |
| --- | --- |
| `main` | Versi stabil |
| `develop` | Integrasi hasil pekerjaan tim |
| `feature/*` | Pengembangan fitur |
| `fix/*` | Perbaikan bug |
| `refactor/*` | Perubahan struktur kode |
| `docs/*` | Dokumentasi |
| `chore/*` | Maintenance |
| `hotfix/*` | Perbaikan mendesak pada versi production |

### 3.3. Git Workflow

```mermaid
flowchart LR
    A[Feature branch] --> B[Pull Request]
    B --> C[develop]
    C --> D[Testing]
    D --> E[main]
```

1. Kerjakan fitur pada branch terpisah, misalnya `feature/auth` atau `feature/recommendation`.
2. Buat Pull Request untuk mengintegrasikan pekerjaan ke branch `develop`.
3. Lakukan testing terhadap hasil integrasi.
4. Integrasikan hasil yang stabil ke branch `main`.

---

## 4. Application Architecture

### 4.1. Backend — `server/src/`

Pembagian tanggung jawab setiap layer backend:

| Layer / Folder | Tanggung jawab |
| --- | --- |
| `routes` | Mendefinisikan endpoint API |
| `controllers` | Menangani request dan response |
| `services` | Menjalankan business logic |
| `repositories` | Mengakses database melalui Prisma |
| `algorithms` | Menjalankan algoritma rekomendasi |
| `middlewares` | Menangani validation, authentication, dan error handling |
| `config` | Menyimpan konfigurasi aplikasi |
| `types` | Mendefinisikan tipe data |

### 4.2. Frontend

Struktur folder frontend belum ditetapkan secara final. Library tambahan dapat digunakan sesuai kebutuhan.

---

## 5. Development Roadmap

Roadmap terdiri dari **8 epic** dan **66 task**. Gunakan Task ID sebagai referensi pekerjaan saat berkolaborasi melalui GitHub.

| Epic | Nama | Task ID | Jumlah |
| --- | --- | --- | ---: |
| [EP-01](#ep-01--application-foundation) | Application Foundation | ML-01 – ML-07 | 7 |
| [EP-02](#ep-02--dataset--database) | Dataset & Database | ML-08 – ML-15 | 8 |
| [EP-03](#ep-03--menu-catalog) | Menu Catalog | ML-16 – ML-22 | 7 |
| [EP-04](#ep-04--meal-planner--recommendation) | Meal Planner & Recommendation | ML-23 – ML-34 | 12 |
| [EP-05](#ep-05--recommendation-results) | Recommendation Results | ML-35 – ML-43 | 9 |
| [EP-06](#ep-06--recipe-details) | Recipe Details | ML-44 – ML-49 | 6 |
| [EP-07](#ep-07--shopping-list) | Shopping List | ML-50 – ML-57 | 8 |
| [EP-08](#ep-08--quality-assurance--deployment) | Quality Assurance & Deployment | ML-58 – ML-66 | 9 |
| | **Total** | | **66** |

### EP-01 — Application Foundation

**Status umum:** Sebagian besar sudah selesai.

Fondasi aplikasi yang akan digunakan oleh seluruh anggota tim.

| Task ID | Task |
| --- | --- |
| ML-01 | Initialize PERN monorepo |
| ML-02 | Setup Supabase dan Prisma |
| ML-03 | Setup GitHub collaboration |
| ML-04 | Define architecture and folder conventions |
| ML-05 | Setup `AGENTS.md` dan development guidelines |
| ML-06 | Setup global UI layout dan navigation |
| ML-07 | Define shared API response conventions |

### EP-02 — Dataset & Database

**Prioritas:** Critical dependency.

| Task ID | Task |
| --- | --- |
| ML-08 | Audit dataset 160 menu |
| ML-09 | Cleaning dan normalisasi bahan makanan |
| ML-10 | Normalisasi satuan dan harga bahan |
| ML-11 | Finalize ERD |
| ML-12 | Implement Prisma schema |
| ML-13 | Create initial database migration |
| ML-14 | Import dan seed dataset |
| ML-15 | Validate recipe cost consistency |

> [!IMPORTANT]
> Jangan membuat-buat harga, kuantitas, maupun bahan makanan untuk menutupi data yang hilang.

### EP-03 — Menu Catalog

| Task ID | Task | Layer |
| --- | --- | --- |
| ML-16 | `GET /api/recipes` | Backend |
| ML-17 | Search dan category filter | Fullstack |
| ML-18 | Pagination menu | Fullstack |
| ML-19 | Menu catalog page | Frontend |
| ML-20 | Recipe cards | Frontend |
| ML-21 | Loading dan empty states | Frontend |
| ML-22 | Catalog integration testing | Testing |

**Definition of Done:** Pengguna dapat melihat dan mencari menu yang berasal dari database Supabase.

### EP-04 — Meal Planner & Recommendation

**Core feature:** Epic utama Mealytics yang diperkirakan memiliki tingkat kesulitan tertinggi.

| Task ID | Task | Layer |
| --- | --- | --- |
| ML-23 | Define recommendation input contract | Shared |
| ML-24 | Create meal planner form | Frontend |
| ML-25 | Implement manual input validation | Backend |
| ML-26 | Implement portion scaling | Backend |
| ML-27 | Implement cost calculation | Backend |
| ML-28 | Implement recommendation search algorithm | Backend |
| ML-29 | Implement pruning | Backend |
| ML-30 | Implement recommendation scoring | Backend |
| ML-31 | Implement minimum feasible budget | Backend |
| ML-32 | `POST /api/recommendations` | Backend |
| ML-33 | Integrate planner with API | Frontend |
| ML-34 | Algorithm unit testing | Testing |

### EP-05 — Recommendation Results

| Task ID | Task | Layer |
| --- | --- | --- |
| ML-35 | Define recommendation response contract | Shared |
| ML-36 | Display recommended menu combinations | Frontend |
| ML-37 | Display budget utilization | Frontend |
| ML-38 | Display remaining budget | Frontend |
| ML-39 | Select alternative recommendation | Frontend |
| ML-40 | Display score breakdown | Frontend |
| ML-41 | Display infeasible recommendation | Frontend |
| ML-42 | Implement adjustment suggestions | Fullstack |
| ML-43 | Recommendation integration testing | Testing |

### EP-06 — Recipe Details

| Task ID | Task | Layer |
| --- | --- | --- |
| ML-44 | `GET /api/recipes/:id` | Backend |
| ML-45 | Implement recipe detail component | Frontend |
| ML-46 | Display ingredient quantities | Fullstack |
| ML-47 | Display estimated ingredient costs | Fullstack |
| ML-48 | Display cooking instructions jika tersedia | Frontend |
| ML-49 | Handle missing ingredient data | Fullstack |

### EP-07 — Shopping List

| Task ID | Task | Layer |
| --- | --- | --- |
| ML-50 | Consolidate ingredients across menus | Backend |
| ML-51 | Handle matching dan incompatible units | Backend |
| ML-52 | Calculate consolidated shopping cost | Backend |
| ML-53 | Implement shopping list endpoint | Backend |
| ML-54 | Create shopping list page | Frontend |
| ML-55 | Implement ingredient checklist | Frontend |
| ML-56 | Export shopping list as CSV | Frontend |
| ML-57 | Shopping list integration testing | Testing |

### EP-08 — Quality Assurance & Deployment

| Task ID | Task |
| --- | --- |
| ML-58 | Responsive design verification |
| ML-59 | Backend input validation review |
| ML-60 | Algorithm performance testing |
| ML-61 | Database consistency testing |
| ML-62 | API documentation menggunakan OpenAPI |
| ML-63 | Setup Scalar API documentation |
| ML-64 | Frontend deployment |
| ML-65 | Backend deployment |
| ML-66 | End-to-end verification |
