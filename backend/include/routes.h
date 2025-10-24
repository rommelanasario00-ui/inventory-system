#pragma once
#include "crow.h"
#include "database.h"

void setupRoutes(crow::SimpleApp& app, Database& db);
