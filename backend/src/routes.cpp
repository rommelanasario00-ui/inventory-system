#include "routes.h"

void setupRoutes(crow::SimpleApp& app, Database& db) {
    // GET all employees
    CROW_ROUTE(app, "/api/employees").methods(crow::HTTPMethod::GET)(
        [&db]() {
            auto employees = db.getAllEmployees();
            crow::json::wvalue response;
            int i = 0;
            for (const auto& e : employees) {
                response[i]["id"] = e.id;
                response[i]["name"] = e.name;
                response[i]["rate"] = e.hourly_rate;
                i++;
            }
            return response;
        });

    // POST new employee
    CROW_ROUTE(app, "/api/employees").methods(crow::HTTPMethod::POST)(
        [&db](const crow::request& req) {
            auto body = crow::json::load(req.body);
            if (!body || !body.has("name") || !body.has("rate")) {
                return crow::response(400, "Invalid input");
            }

            std::string name = body["name"].s();
            double rate = body["rate"].d();
            db.addEmployee(name, rate);

            return crow::response(200, "Employee added");
        });
}
