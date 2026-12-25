# Medidores

> Adicione medidores à visão de voo do MavCraft GCS, use Valores rápidos, mude a aparência de um medidor e crie um painel de controle com seus próprios botões de ação.

Medidores são instrumentos que você coloca na visão de voo: um mostrador, um número, uma barra, um gráfico, um conjunto de Valores rápidos ou um painel de controle com seus próprios botões. Você pode mover, redimensionar, travar e abrir em janela própria qualquer medidor.

## Adicionar um medidor

![O menu Medidor: painéis prontos como Painel de controle e Bateria, Painéis salvos e Painéis, uma lista Sugeridos de valores com seus tipos, e o formulário Personalizado com os tipos Mostrador, Número, Barra e Gráfico](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Clique em **Medidor**, no canto superior direito da visão de voo.

2. Escolha no menu:

   - **Painel de controle**, **Controles de voo**, **Controle de carga**, **Proximidade** e **Bateria** são painéis prontos.
   - **Painéis salvos** e **Painéis** guardam painéis e placas que você salvou antes.
   - **Sugeridos** lista valores comuns, como Velocidade aerodinâmica, Velocidade no solo, Altitude, Taxa de subida e Tensão da bateria. Escolha um para adicioná-lo.
   - **Personalizado** adiciona qualquer valor. Pesquise por ele, como `servo3` ou `ekf vel`, depois escolha o tipo: **Mostrador**, **Número**, **Barra** ou **Gráfico**, e escolha **Adicionar medidor**.

Clique com o botão direito em um medidor para abrir o menu dele:

- **Editar…** muda o que ele mostra, a faixa e os níveis de alerta.
- **Estilo** e **Aparência…** mudam a aparência (veja abaixo).
- **Duplicar**, **Travar posição**, **Abrir na sua própria janela** e **Remover**.

Arraste um medidor para movê-lo. Um medidor travado não pode ser movido até você destravá-lo.

## Valores rápidos

**Valores rápidos** é uma pequena lista de valores, um por linha, que você escolhe. Use-a para acompanhar os poucos números que mais importam para você.

- Adicione um valor com **Adicionar valor…**, ou marque um com uma estrela na gaveta **Status**. Quando você marca um valor em Status, ele aparece aqui.
- Remova um valor com **Remover valor**, e remova o medidor inteiro com **Remover medidor**.
- Um medidor vazio diz *Adicione um valor, ou marque um com uma estrela na gaveta Status*.

## Aparência

Clique com o botão direito em um medidor e escolha **Aparência…** para mudar o visual dele. O painel tem estas configurações:

![O painel Aparência de um medidor de mostrador, com as configurações Fundo, Texto, Cor e Escala, e os botões Redefinir e Aplicar a todos os medidores na parte de baixo](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Fundo:** opacidade, desfoque, borda e sombra.
- **Texto:** mostrar o nome, contorno do texto, brilho do nome, brilho do valor e tamanho do valor.
- **Cor:** a cor de destaque, entre as dez cores do painel (laranja é a cor do tema).
- **Escala:** números da escala, brilho e tamanho do texto dos eixos, e a trilha.

Clique em **Redefinir** para voltar ao visual padrão. Clique em **Aplicar a todos os medidores** para dar a todos os medidores, e aos novos, este visual.

## Painel de controle

![O medidor Painel de controle com seus botões padrão: Retornar, Pousar, Manter, Iniciar missão, Armar e Desarmar](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Um painel de controle é um grupo de botões que enviam comandos ao veículo. Use-o para as ações que você repete: retornar, pousar, manter, iniciar uma missão, armar, trocar o modo ou definir uma saída.

### Adicionar e editar botões

Clique com o botão direito no painel e escolha **Adicionar botão**. Clique com o botão direito em um botão para editá-lo, duplicá-lo, movê-lo ou removê-lo. Cada botão tem:

- **Ação:** retornar, pousar, manter, iniciar missão, decolar, armar, desarmar, modo de voo, definir servo, relé, função auxiliar, tirar foto ou mudar a velocidade.
- **Rótulo, ícone e cor**, e um título para o painel.
- **Confirmação:** como o botão pede antes de enviar. Escolha **Instantânea**, **Clicar duas vezes** (clique, depois clique de novo em até 3 segundos), **Segurar** (pressione e segure até o botão se encher) ou **Deslizar** (deslize pelo botão para enviar).

Algumas ações sempre exigem uma confirmação. Enquanto o veículo está armado, um botão pode pedir mais.

Cada botão mostra por que está desligado quando não pode ser usado, por exemplo *Nenhum veículo conectado*, *O veículo não está armado* ou *Este veículo não tem esse comando*.

### Botões e mudanças de veículo

Um botão é configurado para o veículo para o qual foi criado. Se você escolher outro tipo de veículo, o botão mostra **Configurado para ..., não para este ...** e aguarda. Clique nele para remapeá-lo, confira as configurações e pressione **Concluído** para usá-lo neste veículo.

Os painéis que você cria ficam em **Painéis salvos**, para que você possa adicioná-los de novo depois de fechá-los.

## Controles de voo

**Controles de voo** é um painel pronto com os botões de voo usuais: Pausar, Altitude, Velocidade e seus próprios botões. É um bom ponto de partida antes de criar o seu próprio painel de controle.

Source: https://docs.uavmatrix.com/pt/mavcraft/gadgets/
