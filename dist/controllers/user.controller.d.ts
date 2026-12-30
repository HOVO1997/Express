import type { Request, Response } from "express";
type IdParams = {
    id: string;
};
export declare const getUser: (req: Request<IdParams>, res: Response) => Promise<void>;
export declare const createUser: (req: Request, res: Response) => Promise<void>;
export declare const updateUser: (req: Request<IdParams>, res: Response) => Promise<void>;
export declare const deleteUser: (req: Request<IdParams>, res: Response) => Promise<void>;
export declare const getUserNotes: (req: Request<IdParams>, res: Response) => Promise<void>;
export {};
//# sourceMappingURL=user.controller.d.ts.map