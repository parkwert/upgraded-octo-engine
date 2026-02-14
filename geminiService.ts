
import { GoogleGenAI } from "@google/genai";
import { Product, Sale } from "../types";

// Always use process.env.API_KEY directly for initialization.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBusinessInsights = async (products: Product[], sales: Sale[]) => {
  const model = "gemini-3-flash-preview";
  
  const context = `
    Você é um consultor de negócios especializado em lojas de presentes "Mimos e Presentes Personalizados".
    Estoque atual: ${JSON.stringify(products.map(p => ({ nome: p.name, estoque: p.stock, min: p.minStock, lucro_un: p.sellPrice - p.costPrice })))}
    Histórico de vendas: ${JSON.stringify(sales.map(s => ({ total: s.total, lucro: s.profit, data: new Date(s.timestamp).toLocaleDateString() })))}
  `;

  const prompt = `
    Com base nos dados acima, forneça 3 insights rápidos e práticos em português para o dono da loja.
    Foque em:
    1. Itens com estoque crítico ou que precisam de reposição.
    2. Sugestão de promoção para itens parados ou aumento de preço para itens lucrativos.
    3. Uma dica de marketing para a semana.
    
    Retorne apenas os 3 pontos em formato de lista Markdown curta.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction: context,
        temperature: 0.7,
      }
    });
    // Use the .text property to access the generated text directly.
    return response.text || "Sem insights disponíveis no momento.";
  } catch (error) {
    console.error("Erro ao buscar insights:", error);
    return "Erro ao conectar com a IA para gerar insights.";
  }
};
