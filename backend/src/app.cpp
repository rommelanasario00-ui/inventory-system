#include "crow.h"
#include "database.h"
#include "routes.h"

int main() {
    crow::SimpleApp app;

    Database db("../backend/payroll.db");
    db.init();

    setupRoutes(app, db);

    app.port(18080).multithreaded().run();
}
    