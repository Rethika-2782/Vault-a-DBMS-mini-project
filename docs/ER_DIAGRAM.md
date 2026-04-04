# Vaultéa – Entity Relationship Diagram

## Overview

The Vaultéa database models a Personal Information Management System with users, profiles, diary entries, bank vaults, expenses, contacts, and security features.

## Entity Relationship Diagram (Mermaid)

```mermaid
erDiagram
    users ||--o| profiles : has
    users ||--o{ diary_entries : writes
    users ||--o{ bank_vaults : owns
    users ||--o{ salary_records : has
    users ||--o{ expenses : tracks
    users ||--o{ contacts : maintains
    users ||--o{ login_history : generates
    users ||--o{ audit_logs : triggers
    users ||--o{ otp_codes : uses
    
    salary_records ||--o{ expenses : links
    expense_categories ||--o{ expenses : categorizes
    
    users {
        int id PK
        string email UK
        string password_hash
        enum role
        boolean two_fa_enabled
    }
    
    profiles {
        int id PK
        int user_id FK
        string full_name
        string student_id
        string college
        decimal cgpa
        text notes
    }
    
    diary_entries {
        int id PK
        int user_id FK
        text content
        string mood
        int word_count
    }
    
    bank_vaults {
        int id PK
        int user_id FK
        string bank_name
        text account_number_encrypted
        string ifsc
        text card_number_encrypted
        text pin_encrypted
        text cvv_encrypted
    }
    
    salary_records {
        int id PK
        int user_id FK
        int month
        int year
        decimal amount
    }
    
    expenses {
        int id PK
        int user_id FK
        int salary_id FK
        int category_id FK
        decimal amount
        date date
        string description
    }
    
    expense_categories {
        int id PK
        string name UK
    }
    
    contacts {
        int id PK
        int user_id FK
        string name
        string phone
        string email
        string relationship
        boolean is_emergency
    }
    
    login_history {
        int id PK
        int user_id FK
        string ip_address
        text user_agent
        timestamp login_at
    }
    
    audit_logs {
        int id PK
        int user_id FK
        string action
        string table_name
        int record_id
        json old_values
        json new_values
    }
    
    otp_codes {
        int id PK
        int user_id FK
        string code
        enum purpose
        timestamp expires_at
        boolean used
    }
```

## Relationships

| Relationship | Type | Description |
|-------------|------|-------------|
| users – profiles | 1:1 | Each user has at most one profile |
| users – diary_entries | 1:N | A user can have many diary entries |
| users – bank_vaults | 1:N | A user can store multiple bank records |
| users – salary_records | 1:N | A user can have monthly salary records |
| users – expenses | 1:N | A user tracks many expenses |
| users – contacts | 1:N | A user maintains trusted contacts |
| users – login_history | 1:N | Each login creates a history record |
| salary_records – expenses | 1:N | Expenses can link to a monthly salary |
| expense_categories – expenses | 1:N | Each category has many expenses |

## Key Constraints

- **users.email**: UNIQUE
- **profiles.cgpa**: CHECK (0–10)
- **salary_records**: UNIQUE (user_id, month, year)
- **bank_vaults**: Sensitive fields stored encrypted (AES-256-GCM)
