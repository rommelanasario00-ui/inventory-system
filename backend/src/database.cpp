#include "database.h"
#include <iostream>

Database::Database(const std::string& dbPath) {
    if (sqlite3_open(dbPath.c_str(), &db)) {
        std::cerr << "❌ Failed to open DB: " << sqlite3_errmsg(db) << std::endl;
        db = nullptr;
    }
}

Database::~Database() {
    if (db) sqlite3_close(db);
}

void Database::init() {
    const char* sql = "CREATE TABLE IF NOT EXISTS employees ("
                      "id INTEGER PRIMARY KEY AUTOINCREMENT, "
                      "name TEXT NOT NULL, "
                      "hourly_rate REAL NOT NULL);";
    char* errMsg = nullptr;
    if (sqlite3_exec(db, sql, nullptr, nullptr, &errMsg) != SQLITE_OK) {
        std::cerr << "DB Init Error: " << errMsg << std::endl;
        sqlite3_free(errMsg);
    }
}

std::vector<Employee> Database::getAllEmployees() {
    std::vector<Employee> employees;
    const char* sql = "SELECT id, name, hourly_rate FROM employees;";
    sqlite3_stmt* stmt;

    if (sqlite3_prepare_v2(db, sql, -1, &stmt, nullptr) == SQLITE_OK) {
        while (sqlite3_step(stmt) == SQLITE_ROW) {
            Employee e;
            e.id = sqlite3_column_int(stmt, 0);
            e.name = reinterpret_cast<const char*>(sqlite3_column_text(stmt, 1));
            e.hourly_rate = sqlite3_column_double(stmt, 2);
            employees.push_back(e);
        }
        sqlite3_finalize(stmt);
    }
    return employees;
}

void Database::addEmployee(const std::string& name, double rate) {
    const char* sql = "INSERT INTO employees (name, hourly_rate) VALUES (?, ?);";
    sqlite3_stmt* stmt;

    if (sqlite3_prepare_v2(db, sql, -1, &stmt, nullptr) == SQLITE_OK) {
        sqlite3_bind_text(stmt, 1, name.c_str(), -1, SQLITE_TRANSIENT);
        sqlite3_bind_double(stmt, 2, rate);
        sqlite3_step(stmt);
        sqlite3_finalize(stmt);
    }
}
