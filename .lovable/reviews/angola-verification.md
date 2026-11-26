# Verificação da atualização para Angola

- Removidos os dois elementos assinalados no topo e os links de texto do rodapé. A gestão de privacidade continua acessível pelo ícone de escudo, sem alterar o bloqueio do rastreamento.
- Vídeo mantém 300 × 533,328125 px em 1366 × 900 e 390 × 844. Posição e dimensões idênticas antes e depois da oferta. Sem rolagem automática nem excesso horizontal.
- Aviso sobre fundo preto dentro do vídeo, com mão de paragem e botão vermelho. Pausa e regresso à reprodução verificados nas duas dimensões; intenção de saída pelo topo verificada em computador.
- Não se manipulou o histórico nem se bloqueou a saída. Navegadores móveis não permitem garantir um aviso visível antes do botão Voltar ou de fechar o separador; visibilitychange/pagehide deixam o aviso preparado para o regresso. Esta limitação não foi testada num iPhone físico.
- Oferta ausente a 1563 segundos e presente a 1564 segundos; 9.997 Kz riscados e identificados como valor de referência, 4.997 Kz destacados. Link mantém o destino EscalePay existente; não se alterou o preço cobrado no checkout externo nem se fez pagamento.
- Playwright com reprodução real e assets exatos descarregados pelo CLI, servidos no teste com respostas parciais; sem erros JavaScript. Capturas de computador, aviso móvel e oferta revistas.
- Seis testes passam, com 26 asserções, incluindo preços e elegibilidade do aviso; build OK.
- UTMify permanece inativa, à espera de confirmação dos destinatários, fora do âmbito desta atualização. Não publicado.