import { describe, it, expect, vi } from "vitest";
import { authorize } from "../src/middlewares/authorize.middleware.js";

function createResponse() {
    return {
        status: vi.fn().mockReturnThis(),
        json: vi.fn()
    };
}

describe("Middleware de autorización", () => {
    it("permite el acceso a un administrador", () => {
        const req = { user: { role: "admin" } };
        const res = createResponse();
        const next = vi.fn();

        authorize("admin")(req, res, next);

        expect(next).toHaveBeenCalledOnce();
    });

    it("rechaza a un cliente en una ruta administrativa", () => {
        const req = { user: { role: "customer" } };
        const res = createResponse();
        const next = vi.fn();

        authorize("admin")(req, res, next);

        expect(res.status).toHaveBeenCalledWith(403);
        expect(next).not.toHaveBeenCalled();
    });

    it("rechaza a un usuario no autenticado", () => {
        const req = {};
        const res = createResponse();
        const next = vi.fn();

        authorize("admin")(req, res, next);

        expect(res.status).toHaveBeenCalledWith(401);
        expect(next).not.toHaveBeenCalled();
    });
});