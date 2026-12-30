import type { Request, Response } from "express";
type IdParams = {
    id: string;
};
export declare const getNotes: (req: Request, res: Response) => Promise<void>;
export declare const getNote: (req: Request<IdParams>, res: Response) => Promise<void>;
export declare const createNote: (req: Request, res: Response) => Promise<void>;
export declare const updateNote: (req: Request<IdParams>, res: Response) => Promise<void>;
export declare const deleteNote: (req: Request<IdParams>, res: Response) => Promise<void>;
export {};
//# sourceMappingURL=notes.controller.d.ts.map