import { Request, Response } from "express";
import prisma from "@database";


export const createCalcado = async (req: Request, res: Response) => {
    const { nome_produto, cor, marca, tamanho, preco, quantidade_em_estoque } = req.body;
    try {
        if (!nome_produto || !cor || !marca || !tamanho || !preco || !quantidade_em_estoque) {
            return res.status(400).json({
                message: "Insira todos os dados",
            });
        }

        const novoCalcado = await prisma.calcado.create({
            data: {
                nome_produto,
                cor,
                marca,
                tamanho,
                preco,
                quantidade_em_estoque
            }
        });

        return res.status(201).json(novoCalcado);

    } catch (error){
        return res.status(400).json({
            message: "Erro ao criar um novo calçado.",
            error,
        });
    }
}


export const readCalcados = async (req: Request, res: Response) => {
    try {
        const calcados = await prisma.calcado.findMany();

        if (!calcados) {
            return res.status(404).json({
                message: "Nenhum calçado criado ainda."
            });
        }
    } catch (error){
        return res.status(400).json({
            message: "Erro ao buscar calçados",
            error,
        });
    }
}


export const updateCalcados = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { nome_produto, cor, marca, tamanho, preco, quantidade_em_estoque } = req.body;
    if (!nome_produto && !cor && !marca && !tamanho && !preco && !quantidade_em_estoque) {
        return res.status(400).json({
            message: "Nenhum dado inserido",
        });
    }


}