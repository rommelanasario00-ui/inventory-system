#pragma once
#include <sqlite3.h>
#include <string>
#include <vector>
#include <stdexcept>


struct Employee {
    int id;
    std::string name;
    double hourly_rate;
};

class Database {
public:
    Database(const std::string& dbPath);
    ~Database();
    void init();
    std::vector<Employee> getAllEmployees();
    void addEmployee(const std::string& name, double rate);

private:
    sqlite3* db;
};
