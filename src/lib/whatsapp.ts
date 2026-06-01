/* =================================================================
 * Função centralizada para gerar links do WhatsApp.
 * Use sempre estas funções — nunca monte o link "na mão".
 * ================================================================= */

import { contato } from "@/data/site-content";

/**
 * Gera um link wa.me com mensagem pré-preenchida.
 * @param mensagem Texto da mensagem (opcional). Sem argumento, usa a padrão.
 */
export function linkWhatsApp(mensagem?: string): string {
  const texto = mensagem ?? contato.mensagemPadrao;
  return `https://wa.me/${contato.whatsappNumero}?text=${encodeURIComponent(texto)}`;
}

/**
 * Gera um link de WhatsApp contextualizado para um serviço.
 * Substitui {servico} no modelo de mensagem.
 */
export function linkWhatsAppServico(nomeServico: string): string {
  const texto = contato.mensagemServico.replace("{servico}", nomeServico);
  return linkWhatsApp(texto);
}
