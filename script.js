document.addEventListener('DOMContentLoaded', () => {
    console.log('O script da página M&A Diarista foi carregado com sucesso!');

    const modal = document.getElementById('jobModal');
    const openBtn = document.getElementById('openModalBtn');
    const closeBtn = document.querySelector('.close-btn');
    const whatsappContactBtn = document.getElementById('contactWhatsAppBtn');

    // Abre o modal
    openBtn.addEventListener('click', () => {
        modal.style.display = 'flex';
    });

    // Fecha o modal ao clicar no 'x' ou no fundo
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    });

    // Lógica para enviar a mensagem preenchida para o WhatsApp
    whatsappContactBtn.addEventListener('click', () => {
        const mensagem = `DIARISTA ou PASSADEIRA(OBRIGATORIO FOTO DO RG E CPF)

Olá, tenho interesse na vaga e gostaria de agendar uma entrevista.

Nome Completo:
Idade:
Disponibilidade:

Fico no aguardo de mais informações sobre o processo seletivo.`

        const whatsappURL = `https://wa.me/5511969472751?text=${encodeURIComponent(mensagem)}`;
        window.open(whatsappURL, '_blank');
        
        // Fecha o modal após a ação
        modal.style.display = 'none';
    });
});