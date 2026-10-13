"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PokedexController = void 0;
// Sem try/catch: no Express 5 erros de funções async vão para o errorHandler global.
class PokedexController {
    searchPokedex;
    constructor(searchPokedex) {
        this.searchPokedex = searchPokedex;
    }
    search = async (req, res) => {
        const entry = await this.searchPokedex.execute(String(req.query.name));
        return res.status(200).json(entry);
    };
}
exports.PokedexController = PokedexController;
