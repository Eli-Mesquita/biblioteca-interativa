/* MYSTERY IN LONDON — texto novo, em inglês A1-A2, a partir da premissa da história de Helen Brooke.
   Formato (lido por motor.js):
   # id | cenário | figura | efeitos          ~ tradução
   > destino | escolha | tradução | condição | efeitos
   ? atributo | se passa | se falha | escolha | tradução | condição | efeitos     (teste de dados)
   q acerto | erro | pergunta certa em inglês | pedido em português | pedido em inglês   (monte a pergunta; o português só aparece com a página traduzida)
   ! se vence | se perde | se foge | inimigo | tradução | Habilidade | Energia | figura
   $ win/mid/lose | título | tradução                                   (final) */
const LONDRES=String.raw`
# home | home | freewell |
It is a cold November evening in 1898. You are Mycroft Pound, the famous detective. You are at home in London, and you are reading by the fire.
There is a knock at the door. It is Inspector Freewell. His face is white.
'Please come to Whitechapel, Mr Pound. There is a woman in the street. She is alive, but she is very hurt. I think it is the Whitechapel Killer again!'
~ É uma noite fria de novembro de 1898. Você é Mycroft Pound, o famoso detetive. Você está em casa, em Londres, lendo perto da lareira.
Alguém bate à porta. É o inspetor Freewell. O rosto dele está branco.
"Por favor, venha a Whitechapel, senhor Pound. Há uma mulher na rua. Ela está viva, mas muito ferida. Acho que é o Assassino de Whitechapel de novo!"
> bag | Open your bag and get ready | Abrir a mala e se preparar
> e_chair | Say no. It is late and it is cold | Dizer não. É tarde e está frio

# bag | home | bag | pack
You have a small bag. You cannot carry everything, so you must choose.
'Six women are dead because of this man,' says the inspector. 'He always has a long knife. And he is fast.'
You look at the clock. It is five o'clock.
~ Você tem uma mala pequena. Não dá para levar tudo, então é preciso escolher.
"Seis mulheres morreram por causa desse homem", diz o inspetor. "Ele sempre tem uma faca comprida. E é rápido."
Você olha o relógio. São cinco horas.
> street | Go to Whitechapel with the inspector | Ir a Whitechapel com o inspetor | | time-1 warm-1

# street | street | annie |
You arrive in Whitechapel. There is fog everywhere. A young woman is lying in the street, near a pub called the Rose and Crown. She cannot speak.
On the wet road you can see the tracks of a bicycle. The lights in the pub are warm and yellow.
~ Você chega a Whitechapel. Há neblina por toda parte. Uma moça está caída na rua, perto de um pub chamado Rose and Crown. Ela não consegue falar.
Na rua molhada dá para ver as marcas de uma bicicleta. As luzes do pub são quentes e amarelas.
> glass | Look at the ground with your magnifying glass | Examinar o chão com a lupa | glass&!button
? skill | help | helpbad | Stop the blood and help the woman | Estancar o sangue e ajudar a mulher | !_helped
> tracks | Follow the bicycle tracks | Seguir as marcas da bicicleta | !ledger&!_vane
> pub | Go into the Rose and Crown | Entrar no Rose and Crown

# glass | street | button | *button
You go down on your knees and look carefully. There is something small and gold near the wall.
It is a button from a sailor's coat. There is a little ship on it, and there is some red mud on the ship.
~ Você se ajoelha e olha com cuidado. Há algo pequeno e dourado perto da parede.
É um botão do casaco de um marinheiro. Há um naviozinho nele e um pouco de lama vermelha no navio.
> street | Put the button in your pocket | Guardar o botão no bolso

# help | street | annie | _helped luck+1
You work quickly and you stop the blood. The woman opens her eyes.
'Ear... ring,' she says. 'He has... an earring.' Then she closes her eyes again.
'She is going to live!' says the inspector. A policeman takes her to the hospital.
~ Você trabalha depressa e estanca o sangue. A mulher abre os olhos.
"Brin... co", ela diz. "Ele tem... um brinco." Depois fecha os olhos de novo.
"Ela vai viver!", diz o inspetor. Um policial a leva para o hospital.
> street | Look around the street again | Olhar a rua outra vez

# helpbad | street | annie | _helped time-1
Your hands are cold and it is dark. You try for a long time. The blood stops, but the woman does not open her eyes.
'Take her to the hospital,' says the inspector to a policeman. 'Quickly!'
~ Suas mãos estão frias e está escuro. Você tenta por muito tempo. O sangue para, mas a mulher não abre os olhos.
"Leve-a para o hospital", diz o inspetor a um policial. "Depressa!"
> street | Look around the street again | Olhar a rua outra vez

# tracks | road | | time-1 warm-1
You follow the bicycle tracks through the fog. They go left, then right, and then they come to a big road. There are a lot of horses here, and the ground is very dark.
~ Você segue as marcas da bicicleta pela neblina. Elas vão para a esquerda, depois para a direita, e chegam a uma rua grande. Há muitos cavalos aqui, e o chão está muito escuro.
> shop | Light your lamp and look for the tracks | Acender a lanterna e procurar as marcas | lamp
? luck | shop | lost | Walk on and hope | Seguir em frente e torcer | !lamp
> street | Go back to the Rose and Crown | Voltar ao Rose and Crown | | time-1 warm-1

# lost | road | | time-1 warm-1
You walk up and down the road for a long time. You see horses, dogs and fog, but you do not see any tracks. You are cold and angry.
~ Você anda de um lado para o outro por muito tempo. Vê cavalos, cachorros e neblina, mas nenhuma marca. Você está com frio e com raiva.
> street | Go back to the Rose and Crown | Voltar ao Rose and Crown

# shop | shop | bike | time-1
The tracks stop at a small shop. The name on the window is VANE'S BICYCLES. There is a wet bicycle near the door, with red mud on it.
There is a light in the shop. Behind the shop you can see a small garden and a back door.
~ As marcas param em uma lojinha. O nome na vitrine é BICICLETAS VANE. Há uma bicicleta molhada perto da porta, suja de lama vermelha.
Há uma luz na loja. Atrás dela, dá para ver um jardinzinho e uma porta dos fundos.
> vane | Knock at the front door | Bater à porta da frente
> garden | Go quietly to the back door | Ir em silêncio até a porta dos fundos
> pub | Remember the name and go back to the pub | Guardar o nome e voltar ao pub

# vane | shop | vane |
A thin man in a good black coat opens the door. He is smiling, but his eyes are cold.
'Good evening. I am Mr Vane. The shop is closed.'
His shoes are clean. But the floor behind him is red with mud. What do you ask him?
~ Um homem magro, com um bom casaco preto, abre a porta. Ele sorri, mas os olhos são frios.
"Boa noite. Eu sou o senhor Vane. A loja está fechada."
Os sapatos dele estão limpos. Mas o chão atrás dele está vermelho de lama. O que você pergunta?
q vaneok | vanebad | Where were you at six o'clock? | Pergunte onde ele estava às seis horas. | Ask Mr Vane about six o'clock.
> pub | Say goodbye and go back to the pub | Despedir-se e voltar ao pub

# vaneok | shop | vane | *mud
'At six o'clock?' he says. 'I was here, with my books. I never go to Whitechapel.'
You smile. You did not say the word 'Whitechapel'.
He sees your face and he closes the door quickly. Now you know: this man has a secret.
~ "Às seis horas?", ele diz. "Eu estava aqui, com meus livros. Nunca vou a Whitechapel."
Você sorri. Você não disse a palavra "Whitechapel".
Ele vê o seu rosto e fecha a porta depressa. Agora você sabe: esse homem tem um segredo.
> garden | Go to the back door | Ir até a porta dos fundos
> pub | Go back to the Rose and Crown | Voltar ao Rose and Crown

# vanebad | shop | vane | time-1
'I do not understand you,' says Mr Vane. 'Go home. It is a bad night for old detectives.' And he closes the door.
~ "Não estou entendendo", diz o senhor Vane. "Vá para casa. É uma noite ruim para detetives velhos." E fecha a porta.
> garden | Go to the back door | Ir até a porta dos fundos
> pub | Go back to the Rose and Crown | Voltar ao Rose and Crown

# garden | shop | mastim |
You open the garden door. It is very quiet. Then you hear a noise behind you. A big black dog is looking at you. It is not a friendly dog.
~ Você abre o portão do jardim. Está tudo muito quieto. Então ouve um barulho atrás de você. Um cachorrão preto está olhando para você. Não é um cachorro amigável.
! office | e_dog | shop | The guard dog | O cão de guarda | 9 | 12 | mastim
? luck | office | shop | Stay still and speak softly to the dog | Ficar parado e falar baixinho com o cachorro

# office | shop | ledger | *ledger _ship
You are in a small office. There is a black book on the table. You open it and you read:
'Jack Dorn, the Californian. Five pounds.' You see this line seven times. There is a woman's name next to every line. The last name is Annie.
So Mr Vane pays the killer! But why?
You hear feet on the stairs.
~ Você está em um escritório pequeno. Há um livro preto na mesa. Você abre e lê:
"Jack Dorn, do Californian. Cinco libras." Essa linha aparece sete vezes. Há o nome de uma mulher ao lado de cada linha. O último nome é Annie.
Então o senhor Vane paga o assassino! Mas por quê?
Você ouve passos na escada.
? luck | pub | caught | Take the book and jump out of the window | Pegar o livro e pular a janela
> caught | Wait for Mr Vane behind the door | Esperar o senhor Vane atrás da porta

# caught | shop | vane |
'Put that book down,' says Mr Vane. He has an iron bar in his hand. 'Those women were in my old house. They saw my work: false money, thousands of pounds. They know too much. And now you know too much, Mr Pound.'
~ "Largue esse livro", diz o senhor Vane. Ele tem uma barra de ferro na mão. "Aquelas mulheres estiveram na minha casa antiga. Elas viram o meu trabalho: dinheiro falso, milhares de libras. Elas sabem demais. E agora o senhor sabe demais, senhor Pound."
! vanedown | e_cellar |  | Mr Vane | O senhor Vane | 10 | 12 | vane
> vanedown | Blow your whistle! The police are near | Soprar o apito! A polícia está perto | whistle | -whistle

# vanedown | shop | vane | _vane luck+1
Mr Vane is on the floor. Two policemen run in and they take him away.
'You have me,' he says. 'But you do not have Jack Dorn. His ship leaves at midnight!'
~ O senhor Vane está no chão. Dois policiais entram correndo e o levam.
"Vocês me pegaram", ele diz. "Mas não pegaram Jack Dorn. O navio dele parte à meia-noite!"
> docks | Run to the London docks | Correr para as docas de Londres | | time-1 warm-1
> pub | Go to the Rose and Crown and ask about Jack Dorn | Ir ao Rose and Crown e perguntar sobre Jack Dorn

# pub | pub | pubfolk | warm+2
You go into the Rose and Crown. It is warm here, and you can smell beer and hot soup. Four people look at you: an old man, a young man, an old woman and a young woman.
A big man is standing near the door. He is listening.
~ Você entra no Rose and Crown. Está quente aqui, e você sente cheiro de cerveja e sopa. Quatro pessoas olham para você: um velho, um rapaz, uma velha e uma moça.
Há um homem grande de pé, perto da porta. Ele está ouvindo.
> oldman | Talk to the old man | Falar com o velho | !_oldman
> youngman | Talk to the young man | Falar com o rapaz | !_young
> oldwoman | Talk to the old woman | Falar com a velha | !_oldw
> youngwoman | Talk to the young woman | Falar com a moça | !_yw
> thug | Talk to the big man near the door | Falar com o homem grande perto da porta | !_thug
> soup | Buy some hot soup and sit down | Comprar uma sopa quente e se sentar | !_soup | _soup
> cable | Go to Cable Street | Ir à Cable Street | _cable&!letter
> limehouse | Go to Limehouse Street | Ir à Limehouse Street | _lime
> docks | Go to the docks and look for the Californian | Ir às docas procurar o Californian | _ship | time-1 warm-1
> street | Go out into the street | Sair para a rua | | time-1 warm-1

# soup | pub | pubfolk | stamina+4 warm+2 time-1
The soup is hot and there is a lot of bread. You eat slowly and you listen to the people. After half an hour you feel strong again.
~ A sopa está quente e há bastante pão. Você come devagar e escuta as pessoas. Depois de meia hora, sente-se forte de novo.
> pub | Stand up and look around | Levantar-se e olhar em volta

# oldman | pub | oldman | _oldman
'Do you know the woman in the street?' you ask the old man.
'What?' he says. 'I can't hear you!' He puts a hand behind his ear.
You take a pencil and some paper. What do you write?
~ "O senhor conhece a mulher que está na rua?", você pergunta ao velho.
"O quê?", ele diz. "Não consigo ouvir!" Ele põe a mão atrás da orelha.
Você pega um lápis e papel. O que você escreve?
q oldman2 | oldman3 | Who did you see tonight? | Pergunte quem ele viu hoje à noite. | Ask the old man about the people in the street.
> pub | Say thank you and talk to another person | Agradecer e falar com outra pessoa

# oldman2 | pub | oldman | *earring
The old man reads your paper and he nods.
'I see very well,' he says. 'A sailor came in at half past five. He had a gold earring and a big blue coat. He looked at Annie, and he smiled. I did not like that smile.'
~ O velho lê o papel e faz que sim com a cabeça.
"Eu enxergo muito bem", ele diz. "Um marinheiro entrou às cinco e meia. Tinha um brinco de ouro e um casacão azul. Olhou para a Annie e sorriu. Não gostei daquele sorriso."
> pub | Say thank you | Agradecer

# oldman3 | pub | oldman | time-1
He reads your paper, and he reads it again. 'I don't understand this,' he says. He drinks his beer and closes his eyes.
~ Ele lê o papel e lê de novo. "Não entendo isto", diz. Bebe a cerveja e fecha os olhos.
> pub | Talk to another person | Falar com outra pessoa

# youngman | pub | youngman | _young _cable time-1
The young man works in the pub. He comes out into the street and looks at the woman.
'That's Annie,' he says. 'She is a nice girl. She lives in Cable Street, I think. It is not far from here.'
~ O rapaz trabalha no pub. Ele sai para a rua e olha a mulher.
"É a Annie", ele diz. "É uma moça boa. Mora na Cable Street, eu acho. Não é longe daqui."
> cable | Go to Cable Street | Ir à Cable Street
> pub | Go back into the pub | Voltar para dentro do pub

# oldwoman | pub | oldwoman | _oldw _cable
'Poor Annie!' says the old woman, and she starts to cry. 'She lives in Cable Street. She was happy this morning. She told me, "I have a secret. I am going to be rich!"'
~ "Pobre Annie!", diz a velha, e começa a chorar. "Ela mora na Cable Street. Estava feliz hoje de manhã. Ela me disse: 'Eu tenho um segredo. Vou ficar rica!'"
> pub | Give her a drink and go back to the others | Oferecer uma bebida e voltar aos outros

# youngwoman | pub | youngwoman | _yw _lime
'I don't know her name,' says the young woman. 'But I know her friend. Her friend is called Rosy, and she lives in Limehouse Street. I don't remember the number.'
~ "Não sei o nome dela", diz a moça. "Mas conheço a amiga dela. A amiga se chama Rosy e mora na Limehouse Street. Não me lembro do número."
> limehouse | Go to Limehouse Street | Ir à Limehouse Street
> pub | Talk to the other people | Falar com as outras pessoas

# thug | pub | thug | _thug
You walk to the big man. He has a broken nose and very big hands.
'You ask a lot of questions, old man,' he says. 'Somebody does not like that. Go home, or I am going to hit you.'
~ Você vai até o homem grande. Ele tem o nariz quebrado e mãos enormes.
"Você faz muitas perguntas, velho", ele diz. "Tem alguém que não gosta disso. Vá para casa, ou eu vou bater em você."
! thugwin | wake | pub | The big man | O homem grande | 10 | 12 | thug
? skill | thugwin | wake | Use your stick: hit his foot and push him | Usar a bengala: acertar o pé e empurrar | stick
> pub | Say sorry and walk away | Pedir desculpas e se afastar

# thugwin | pub | thug | *paid _ship
The big man sits on the floor and holds his head.
'Stop!' he says. 'Mr Vane pays me. He sells bicycles. I watch the street for him, and Jack Dorn does the bad work. Jack is a sailor on the Californian. He leaves at midnight.'
~ O homem grande está sentado no chão, segurando a cabeça.
"Pare!", ele diz. "O senhor Vane me paga. Ele vende bicicletas. Eu vigio a rua para ele, e o Jack Dorn faz o trabalho sujo. O Jack é marinheiro do Californian. Ele parte à meia-noite."
> pub | Let him go and look around | Deixá-lo ir e olhar em volta
> docks | Go to the docks at once | Ir às docas imediatamente | | time-1 warm-1

# wake | street | | stamina=6 time-3 warm-1
You open your eyes. You are lying in a dark street and your head hurts. How long did you sleep? You look at your watch. It is very late!
~ Você abre os olhos. Está caído em uma rua escura e a sua cabeça dói. Quanto tempo dormiu? Você olha o relógio. É muito tarde!
> pub | Stand up and go back to the pub | Levantar-se e voltar ao pub

# cable | street | | time-1 warm-1
Cable Street is long and dark. You ask a child about Annie, and he shows you a small house with a green window. The door is open.
~ A Cable Street é comprida e escura. Você pergunta pela Annie a uma criança, e ela mostra uma casinha de janela verde. A porta está aberta.
> annie | Go into Annie's house | Entrar na casa da Annie
> pub | Go back to the Rose and Crown | Voltar ao Rose and Crown

# annie | room | neighbour |
Annie's room is very small. There is a bed, a table and one chair. A woman comes in with a candle.
'Who are you?' she asks. You tell her about Annie.
'That's terrible! Her best friend is Rosy, in Limehouse Street. And that is Jack, her boyfriend, in the picture. He is a good boy.'
~ O quarto da Annie é muito pequeno. Há uma cama, uma mesa e uma cadeira. Uma mulher entra com uma vela.
"Quem é você?", ela pergunta. Você conta sobre a Annie.
"Que horror! A melhor amiga dela é a Rosy, da Limehouse Street. E aquele é o Jack, o namorado, no retrato. Ele é um bom rapaz."
> photo | Look at the picture | Olhar o retrato | !photo | _lime
> letter | Look under the bed | Olhar debaixo da cama | !letter | _lime
> limehouse | Go to Limehouse Street | Ir à Limehouse Street | | _lime
> pub | Go back to the Rose and Crown | Voltar ao Rose and Crown | | _lime

# photo | room | photo | *photo
In the picture there is a young sailor with a kind face and short dark hair. He does not have an earring. He is holding Annie's hand. On the back you read: 'Jack Reed and Annie, 1898'.
~ No retrato há um jovem marinheiro de rosto bondoso e cabelo escuro e curto. Ele não tem brinco. Está segurando a mão da Annie. No verso, você lê: "Jack Reed e Annie, 1898".
> annie | Put the picture in your bag | Guardar o retrato na mala

# letter | room | letter | *letter _ship
There is a box under the bed. In the box there is a letter:
'Dear Annie, my ship, the Californian, leaves for India at midnight. Meet me at the Rose and Crown. Be careful! Dorn knows that you saw the money. Do not talk to him. Love, Jack.'
~ Há uma caixa debaixo da cama. Na caixa há uma carta:
"Querida Annie, meu navio, o Californian, parte para a Índia à meia-noite. Encontre-me no Rose and Crown. Tenha cuidado! Dorn sabe que você viu o dinheiro. Não fale com ele. Com amor, Jack."
> annie | Look around the room again | Olhar o quarto outra vez
> docks | Go to the docks and find the Californian | Ir às docas e encontrar o Californian | | time-1 warm-1

# limehouse | doors | | time-1 warm-1
You are in Limehouse Street. The fog comes from the river and it is very cold. You can see three doors: a white door, a blue door and a red door. Which door do you want to try?
~ Você está na Limehouse Street. A neblina vem do rio e faz muito frio. Você vê três portas: uma branca, uma azul e uma vermelha. Que porta quer tentar?
> white | Knock at the white door | Bater à porta branca | !_rosy
> blue | Knock at the blue door | Bater à porta azul
> red | Knock at the red door | Bater à porta vermelha | !coat2
> pub | Go back to the Rose and Crown | Voltar ao Rose and Crown

# blue | doors | oldman | warm+1
An old man opens the blue door. He gives you a cup of hot tea.
'Rosy? No, she does not live here,' he says. 'She lives in the white house. And be careful, sir. A bad man sleeps in the red house. He is a sailor.'
~ Um velho abre a porta azul. Ele lhe dá uma xícara de chá quente.
"A Rosy? Não, ela não mora aqui", ele diz. "Ela mora na casa branca. E tenha cuidado, senhor. Um homem mau dorme na casa vermelha. É um marinheiro."
> white | Go to the white door | Ir à porta branca | !_rosy
> limehouse | Say thank you and go back to the street | Agradecer e voltar para a rua
> red | Go to the red door | Ir à porta vermelha | !coat2

# red | doors | |
You knock at the red door. Nobody answers. There is no light in the house. The door is old, and the lock is not very good.
~ Você bate à porta vermelha. Ninguém responde. Não há luz na casa. A porta é velha, e a fechadura não é muito boa.
? skill | redin | redbad | Open the lock with a piece of wire | Abrir a fechadura com um pedaço de arame
> redin | Hit the door hard with your shoulder | Dar um golpe forte na porta com o ombro | boxer
> limehouse | Try another door | Tentar outra porta

# redin | room | coat | *coat2
The room smells of fish and old beer. Behind the door there is a big blue coat. One gold button is missing, and there is blood on the arm.
On the table there is a card: 'J. Dorn, bed 12, the Californian'.
~ O quarto cheira a peixe e cerveja velha. Atrás da porta há um casacão azul. Falta um botão dourado, e há sangue na manga.
Na mesa há um cartão: "J. Dorn, cama 12, o Californian".
> limehouse | Take the coat and go out | Pegar o casaco e sair | | _ship
> docks | Run to the docks | Correr para as docas | | _ship time-1 warm-1

# redbad | doors | police | time-1
'Hey! What are you doing?' A policeman comes out of the fog. 'Are you a thief?' You tell him your name, but he does not believe you. You lose a lot of time.
~ "Ei! O que você está fazendo?" Um policial sai da neblina. "Você é um ladrão?" Você diz o seu nome, mas ele não acredita. Você perde muito tempo.
> limehouse | Try another door | Tentar outra porta

# white | room | rosy | _rosy
A young woman with red hair opens the white door.
'Are you Rosy?' you ask. 'I have some bad news. Your friend Annie is in the hospital.'
Rosy sits down. She cannot speak. How do you help her?
~ Uma moça de cabelo ruivo abre a porta branca.
"Você é a Rosy?", você pergunta. "Tenho uma notícia ruim. Sua amiga Annie está no hospital."
Rosy se senta. Ela não consegue falar. Como você a ajuda?
q rosy2 | rosy3 | Can I get you some water? | Ofereça água a ela, com educação. | She needs some water. Ask her.
> rosy3 | Ask her about Jack at once | Perguntar logo sobre o Jack

# rosy2 | room | rosy | *names _ship _rosyfriend
Rosy drinks the water, and then she looks at you.
'You are kind,' she says. 'Listen. There are two Jacks on the same ship. Jack Reed is Annie's boyfriend, and he is a good man. Jack Dorn is his enemy. Find Jack Dorn! The ship is the Californian. I want to help you.'
~ Rosy bebe a água e depois olha para você.
"O senhor é gentil", ela diz. "Escute. Há dois Jacks no mesmo navio. Jack Reed é o namorado da Annie, e é um homem bom. Jack Dorn é inimigo dele. Encontre Jack Dorn! O navio é o Californian. Eu quero ajudar."
> docks | Go to the docks with Rosy | Ir às docas com a Rosy | | time-1 warm-1
> pub | Tell her to stay at home, and go to the pub | Pedir que ela fique em casa e ir ao pub | | -_rosyfriend

# rosy3 | room | rosy | _ship time-1
Rosy cries for a long time. 'Annie has a boyfriend,' she says at last. 'He is a sailor and his name is Jack. His ship is the Californian. Please go now.' She closes the door.
~ Rosy chora por muito tempo. "A Annie tem um namorado", ela diz por fim. "É marinheiro e se chama Jack. O navio dele é o Californian. Por favor, vá embora." Ela fecha a porta.
> docks | Go to the London docks | Ir às docas de Londres | | time-1 warm-1
> pub | Go back to the Rose and Crown | Voltar ao Rose and Crown

# docks | docks | |
You are at the London docks. There are hundreds of ships, and there are lights on the black water. You must find the Californian before midnight.
There is a bridge in front of you. There are signs to the left and to the right.
~ Você está nas docas de Londres. Há centenas de navios e luzes na água preta. Você precisa encontrar o Californian antes da meia-noite.
Há uma ponte à sua frente. Há placas para a esquerda e para a direita.
> bridge | Go across the bridge | Atravessar a ponte
> eastdock | Go left, to the East India Dock | Ir para a esquerda, à Doca das Índias Orientais
> canada | Go right, to the Canada Dock | Ir para a direita, à Doca do Canadá

# bridge | docks | fisher |
On the other side of the bridge there is an old man with a small boat. He is fishing. Next to him, a sailor is drinking tea.
~ Do outro lado da ponte há um velho com um barquinho. Ele está pescando. Ao lado dele, um marinheiro toma chá.
q fisher | fisher2 | Where is the Californian? | Pergunte ao velho onde está o Californian. | Ask the old man about the ship.
> russian | Talk to the sailor | Falar com o marinheiro
> docks | Go back across the bridge | Voltar pela ponte

# fisher | docks | fisher | _boat
'The Californian? She goes to India, so she is in the East India Dock,' says the old man. 'That's on the left. If she leaves without you, come back to me. My boat is small, but it is fast!'
~ "O Californian? Vai para a Índia, então está na Doca das Índias Orientais", diz o velho. "Fica à esquerda. Se ele partir sem o senhor, volte aqui. Meu barco é pequeno, mas é rápido!"
> eastdock | Go to the East India Dock | Ir à Doca das Índias Orientais

# fisher2 | docks | fisher | time-1
'You want... a what?' says the old man. 'Do you want a fish? I have a very good fish here.' He shows you the fish.
~ "O senhor quer... o quê?", diz o velho. "Quer um peixe? Tenho um peixe muito bom aqui." Ele mostra o peixe.
> docks | Go back across the bridge | Voltar pela ponte

# russian | docks | sailor |
The sailor looks at you and smiles. 'I am from Russia,' he says. 'My English is very small.'
~ O marinheiro olha para você e sorri. "Eu sou da Rússia", ele diz. "Meu inglês é muito pequeno."
> russian2 | Speak to him in Russian | Falar com ele em russo | linguist
> bridge | Smile and talk to the old man | Sorrir e falar com o velho
> docks | Go back across the bridge | Voltar pela ponte

# russian2 | docks | sailor | _boat luck+1 *earring
He is very happy, because nobody speaks Russian here.
'I know the Californian,' he says in Russian. 'There is a sailor with a gold earring on that ship. I saw him washing a knife in the river. Go left! And my friend here has a fast boat.'
~ Ele fica muito feliz, porque ninguém fala russo aqui.
"Conheço o Californian", ele diz em russo. "Há um marinheiro com um brinco de ouro naquele navio. Eu o vi lavando uma faca no rio. Vá para a esquerda! E o meu amigo aqui tem um barco rápido."
> eastdock | Go to the East India Dock | Ir à Doca das Índias Orientais

# canada | docks | smuggler | time-1
There are a lot of ships here, but the Californian is not one of them. Two men are putting heavy boxes into a boat. They stop when they see you. One of them has a knife.
'This is not your dock, old man,' he says.
~ Há muitos navios aqui, mas o Californian não é um deles. Dois homens estão pondo caixas pesadas em um barco. Eles param quando veem você. Um deles tem uma faca.
"Esta não é a sua doca, velho", ele diz.
! boxes | e_canada | docks | The man with the knife | O homem com a faca | 10 | 12 | smuggler
? luck | docks | canada2 | Run back into the fog | Correr de volta para a neblina
> boxes | Blow your whistle | Soprar o apito | whistle | -whistle

# canada2 | docks | smuggler | stamina-3
You run, but the ground is wet. You fall and you hit your arm on a box. The two men laugh. They do not follow you.
~ Você corre, mas o chão está molhado. Você cai e bate o braço em uma caixa. Os dois homens riem. Eles não o seguem.
> docks | Go back to the bridge | Voltar para a ponte

# boxes | docks | money | *money
The two men are gone. You open one of the boxes. It is full of new five-pound notes. You look at one of them under a light. It is false!
On the box you read: 'VANE, for the Californian, India'.
~ Os dois homens se foram. Você abre uma das caixas. Está cheia de notas novas de cinco libras. Você olha uma delas sob a luz. É falsa!
Na caixa você lê: "VANE, para o Californian, Índia".
> docks | Take one note and go back | Levar uma nota e voltar

# eastdock | eastdock | |
This is the East India Dock. And there she is! You can read the name on the side of the big ship: CALIFORNIAN. There is a lot of smoke. The sailors are working fast.
~ Esta é a Doca das Índias Orientais. E lá está ele! Você lê o nome no lado do grande navio: CALIFORNIAN. Há muita fumaça. Os marinheiros trabalham depressa.
> captain | Walk onto the ship and ask for the captain | Subir no navio e procurar o capitão | time>=3
> sneak | Go onto the ship quietly, behind some boxes | Subir em silêncio, atrás de umas caixas | time>=3
> raid | Blow your whistle and call the police to the ship | Soprar o apito e chamar a polícia ao navio | whistle&time>=3 | -whistle
> leaving | The ship is moving! Run! | O navio está se movendo! Corra! | time<3

# leaving | docks | ship | _sea
The Californian is going out of the dock! There are two metres of black water between you and the ship, and now there are three.
~ O Californian está saindo da doca! Há dois metros de água preta entre você e o navio, e agora são três.
? skill | captain | swim | Jump! | Pular!
> rowing | Call the old man with the boat | Chamar o velho do barco | _boat
> swim | Jump into the river and swim | Pular no rio e nadar
> hospital | Let the ship go and visit Annie in the hospital | Deixar o navio ir e visitar a Annie no hospital
> train | Take a fast train to Gravesend and wait for the ship there | Pegar um trem rápido até Gravesend e esperar o navio lá

# swim | water | | warm-3 stamina-3 _sea
The water is so cold that you cannot breathe. You swim, but your clothes are heavy. The ship is going faster and faster.
~ A água está tão fria que você não consegue respirar. Você nada, mas a roupa é pesada. O navio vai cada vez mais rápido.
? skill | wet | e_thames | Swim faster and catch the rope | Nadar mais rápido e pegar a corda
? luck | hospital | e_thames | Swim back to the dock | Nadar de volta para a doca

# wet | deck | | stamina-1
You catch a rope and you climb up the side of the ship. You are wet, cold and very tired, but you are on the Californian!
~ Você pega uma corda e sobe pelo lado do navio. Está molhado, com frio e muito cansado, mas está no Californian!
> captain | Find the captain | Encontrar o capitão
> hold | Go down and look for a warm place | Descer e procurar um lugar quente | | warm+2

# rowing | water | fisher | _sea luck+1
'I told you my boat is fast!' says the old man, and he laughs. The small boat flies across the black water. Soon you can touch the side of the ship. You climb up a rope.
~ "Eu disse que meu barco é rápido!", diz o velho, rindo. O barquinho voa pela água preta. Logo você consegue tocar o lado do navio. Você sobe por uma corda.
> captain | Find the captain | Encontrar o capitão
> sneak | Go quietly along the ship | Andar em silêncio pelo navio

# train | train | | time=1 _sea
You run to the station and you jump onto the last train. It goes along the river, through the fog. From the window you can see the lights of the Californian.
In Gravesend you find a police boat.
~ Você corre até a estação e pula no último trem. Ele segue ao longo do rio, pela neblina. Da janela dá para ver as luzes do Californian.
Em Gravesend, você encontra um barco da polícia.
? luck | raid | e_fogship | Go out onto the river with the police | Sair para o rio com a polícia

# sneak | deck | sailor | _semrelogio
You walk slowly behind the boxes. You can hear two sailors.
'Dorn is down in the hold,' says one of them. 'He is afraid of something. He is always cleaning his knife.'
~ Você anda devagar atrás das caixas. Dá para ouvir dois marinheiros.
"O Dorn está lá embaixo, no porão", diz um deles. "Está com medo de alguma coisa. Vive limpando a faca."
> hold | Go down into the hold | Descer ao porão
> captain | Go and speak to the captain | Ir falar com o capitão

# captain | deck | captain | _semrelogio
The captain is a tall man with a grey beard. He is not happy to see you.
'I am a detective,' you say. 'I must speak to a man called Jack.'
'I have three Jacks,' says the captain. 'And I have no time. What do you want?'
~ O capitão é um homem alto, de barba grisalha. Ele não fica feliz em ver você.
"Sou detetive", você diz. "Preciso falar com um homem chamado Jack."
"Tenho três Jacks", diz o capitão. "E não tenho tempo. O que o senhor quer?"
q jacks | captain2 | Can I see them all? | Peça para ver todos eles. | There are three Jacks. Ask the captain.
> bribe | Show him the false money | Mostrar a ele o dinheiro falso | money
> hold | Do not wait. Run down into the hold | Não esperar. Correr para o porão

# captain2 | deck | captain | luck-1
'I don't understand you, and I don't like you,' says the captain. 'You have five minutes. Then you go into the river!'
~ "Não entendo o senhor e não gosto do senhor", diz o capitão. "Tem cinco minutos. Depois vai para o rio!"
> jacks | Look at the three Jacks quickly | Olhar os três Jacks depressa
> hold | Go down into the hold | Descer ao porão

# bribe | deck | captain |
The captain looks at the false money and his face goes red. Then he speaks very quietly.
'Mr Vane pays me well for those boxes. He can pay you too. One thousand pounds, Mr Pound. Real pounds! Take the money, go home and forget the Californian.'
~ O capitão olha o dinheiro falso e o rosto dele fica vermelho. Então ele fala bem baixo.
"O senhor Vane me paga bem por aquelas caixas. Ele pode pagar o senhor também. Mil libras, senhor Pound. Libras de verdade! Pegue o dinheiro, vá para casa e esqueça o Californian."
> e_bribe | Take the money | Aceitar o dinheiro
> captain3 | 'Give me Dorn, or you go to prison with him' | "Entregue o Dorn, ou vai para a prisão com ele"

# captain3 | deck | captain | *captain
The captain thinks for a minute. He has a wife and four children in Liverpool.
'I am not a killer,' he says at last. 'Dorn is the man with the earring. I can speak to the judge about him and Vane. Come with me.'
~ O capitão pensa por um minuto. Ele tem esposa e quatro filhos em Liverpool.
"Eu não sou assassino", ele diz por fim. "O Dorn é o homem do brinco. Posso falar ao juiz sobre ele e o Vane. Venha comigo."
> jacks | Go with the captain | Ir com o capitão

# jacks | deck | jacks |
Three sailors stand in front of you. They are all called Jack.
The Jack on the left is smoking. The Jack in the middle has a kind face, but he looks very sad. The Jack on the right is smiling, and he has something in his pocket.
~ Três marinheiros estão de pé à sua frente. Todos se chamam Jack.
O Jack da esquerda está fumando. O Jack do meio tem um rosto bondoso, mas parece muito triste. O Jack da direita está sorrindo e tem alguma coisa no bolso.
> jleft | Talk to the Jack on the left | Falar com o Jack da esquerda
> jmid | Talk to the Jack in the middle | Falar com o Jack do meio
> jright | Talk to the Jack on the right | Falar com o Jack da direita
> accuse | Say the name of the killer now | Dizer agora o nome do assassino

# jleft | deck | jackl |
'My name is Jack Hill, sir,' says the first Jack. 'I was in the kitchen all day. I made soup for forty men. Ask them!'
His hands smell of onions. All the sailors laugh.
~ "Meu nome é Jack Hill, senhor", diz o primeiro Jack. "Fiquei na cozinha o dia todo. Fiz sopa para quarenta homens. Pergunte a eles!"
As mãos dele cheiram a cebola. Todos os marinheiros riem.
> jacks | Talk to another Jack | Falar com outro Jack

# jmid | deck | jackm |
'I am Jack Reed,' says the second Jack. 'I waited for a girl tonight, but she did not come. Her name is Annie. Is she all right?'
There is a small red mark on his hand.
~ "Eu sou Jack Reed", diz o segundo Jack. "Esperei uma moça hoje à noite, mas ela não veio. O nome dela é Annie. Ela está bem?"
Há uma pequena marca vermelha na mão dele.
> jmid2 | Tell him about Annie | Contar a ele sobre a Annie
> jacks | Say nothing and talk to another Jack | Não dizer nada e falar com outro Jack

# jmid2 | deck | jackm | _reed
Jack Reed's face goes white. Then he turns and looks at the Jack on the right.
'It was you, Dorn!' he shouts. 'You hit me this morning, and you took her address! Mr Pound, I am with you.'
~ O rosto de Jack Reed fica branco. Então ele se vira e olha para o Jack da direita.
"Foi você, Dorn!", ele grita. "Você me bateu hoje de manhã e pegou o endereço dela! Senhor Pound, estou com o senhor."
> jright | Turn to the Jack on the right | Virar-se para o Jack da direita

# jright | deck | dorn |
This Jack has a gold earring. 'Do you know a woman called Annie?' you ask.
'No,' he says, and he smiles. 'I don't know any Annie.'
His hand goes slowly to his pocket.
~ Este Jack tem um brinco de ouro. "Você conhece uma mulher chamada Annie?", você pergunta.
"Não", ele diz, e sorri. "Não conheço nenhuma Annie."
A mão dele vai devagar para o bolso.
q pocket | dornrun | What do you have in your pocket? | Pergunte o que ele tem no bolso. | Ask Jack about his pocket.
> pocket | 'Your coat needs a button, Mr Dorn' | "Falta um botão no seu casaco, senhor Dorn" | button
> pocket | 'Mr Vane's book has your name in it, Mr Dorn' | "O seu nome está no livro do senhor Vane, senhor Dorn" | ledger
> pocket | 'Rosy knows you, Jack Dorn' | "A Rosy conhece você, Jack Dorn" | names&!ledger
> dornrun | Take his arm | Segurar o braço dele

# accuse | deck | jacks |
'One of these men is the Whitechapel Killer,' you say. Nobody moves. Nobody speaks. Everybody is looking at you.
~ "Um destes homens é o Assassino de Whitechapel", você diz. Ninguém se mexe. Ninguém fala. Todos olham para você.
> e_wrong | 'It is the Jack on the left' | "É o Jack da esquerda"
> e_reed | 'It is the Jack in the middle' | "É o Jack do meio"
> pocket | 'It is the Jack on the right' | "É o Jack da direita"

# pocket | deck | dorn |
Dorn stops smiling. He takes a long knife from his pocket, and there is blood on it.
'You are a clever man, Mr Pound,' he says. 'But clever men die too!'
~ Dorn para de sorrir. Ele tira do bolso uma faca comprida, e há sangue nela.
"O senhor é um homem esperto, senhor Pound", ele diz. "Mas homens espertos também morrem!"
! dorndown | e_deck | hold | Jack Dorn, the killer | Jack Dorn, o assassino | 11 | 12 | dorn
> reedhelp | Shout: 'Now, Reed!' | Gritar: "Agora, Reed!" | _reed

# reedhelp | deck | jackm | luck+1
Jack Reed jumps on Dorn from behind. The knife falls into the river. The two men fight on the floor, and you put a rope around Dorn's hands.
~ Jack Reed pula sobre Dorn por trás. A faca cai no rio. Os dois homens lutam no chão, e você amarra uma corda nas mãos de Dorn.
> dorndown | Stand up and take Dorn | Levantar-se e prender Dorn

# dornrun | hold | dorn | time-1
Dorn hits you and he runs. He jumps down into the hold of the ship. It is dark down there, and there are boxes everywhere.
~ Dorn bate em você e corre. Ele pula para dentro do porão do navio. Está escuro lá embaixo, e há caixas por toda parte.
> hold | Go after him | Ir atrás dele
> lock | Close the door of the hold and call the captain | Fechar a porta do porão e chamar o capitão

# lock | hold | |
You close the big door. Dorn is hitting it from the inside. Then you smell smoke. Dorn is making a fire down there, and there are twelve sailors sleeping near him!
~ Você fecha a grande porta. Dorn está batendo nela por dentro. Então você sente cheiro de fumaça. Dorn está fazendo fogo lá embaixo, e há doze marinheiros dormindo perto dele!
> firehold | Open the door and save the sailors | Abrir a porta e salvar os marinheiros
> e_fire | Wait. The killer cannot leave | Esperar. O assassino não pode sair

# firehold | hold | fire | stamina-2 luck+1
The smoke is black and hot. You shout, and the sailors wake up and run. One, two, three... twelve! Then you see Dorn. His arm is burnt, but he still has the knife.
~ A fumaça é preta e quente. Você grita, e os marinheiros acordam e correm. Um, dois, três... doze! Então você vê Dorn. O braço dele está queimado, mas ele ainda tem a faca.
! dorndown | e_deck |  | Jack Dorn, hurt | Jack Dorn, ferido | 10 | 10 | dorn

# hold | hold | | _semrelogio
You are in the hold of the ship. It is very dark. You can hear the water, and you can hear somebody breathing. He is near you.
~ Você está no porão do navio. Está muito escuro. Dá para ouvir a água, e dá para ouvir alguém respirando. Ele está perto de você.
> holdlamp | Light your lamp | Acender a lanterna | lamp
? luck | holdlamp | holdbad | Walk to the noise in the dark | Andar até o barulho no escuro
? skill | holdlamp | holdbad | Stand still, listen, and then jump | Ficar parado, escutar e então pular

# holdbad | hold | dorn | stamina-4
Something hits you hard. You fall, and you feel a cold knife on your arm. A match burns, and you see a gold earring and a smile.
~ Alguma coisa bate em você com força. Você cai e sente uma faca fria no braço. Um fósforo se acende, e você vê um brinco de ouro e um sorriso.
! dorndown | e_deck |  | Jack Dorn, the killer | Jack Dorn, o assassino | 11 | 12 | dorn

# holdlamp | hold | dorn | *money
You see him first! He is sitting on a box of false money, and his knife is on the floor. His eyes are big and afraid.
~ Você o vê primeiro! Ele está sentado em uma caixa de dinheiro falso, e a faca está no chão. Os olhos dele estão arregalados de medo.
! dorndown | e_deck |  | Jack Dorn, surprised | Jack Dorn, surpreso | 10 | 10 | dorn
q dorndown | holdbad | Put your hands up! | Dê a ordem: mãos para cima! | Stop him! You want to see his hands.

# dorndown | deck | dornrope | *knife
Dorn is on the floor with a rope around his hands. You have his knife. It is over... or is it?
'I only work for money,' says Dorn. 'I am only the hand. You don't know the head!'
~ Dorn está no chão, com uma corda nas mãos. Você está com a faca dele. Acabou... ou não?
"Eu só trabalho por dinheiro", diz Dorn. "Eu sou só a mão. O senhor não conhece a cabeça!"
> trial | Give him to the inspector and go to the judge | Entregá-lo ao inspetor e ir ao juiz
> head | 'I know the head. His name is Vane' | "Conheço a cabeça. O nome dele é Vane" | ledger&!_vane
> head | 'Mr Vane, the bicycle man? Tell me everything' | "O senhor Vane, das bicicletas? Conte-me tudo" | paid&!_vane
> bothtrial | 'The head is in prison. We have Vane too' | "A cabeça está presa. Pegamos o Vane também" | _vane
> e_india | The ship is already at sea. Stay on it | O navio já está no mar. Ficar nele | _sea

# head | shop | vane | time=2
Dorn tells you everything: the false money, the seven women, the black book.
You go to the bicycle shop with Inspector Freewell. There is smoke. Mr Vane is burning his papers. He sees you, takes a bicycle and rides away into the fog!
~ Dorn conta tudo: o dinheiro falso, as sete mulheres, o livro preto.
Você vai à loja de bicicletas com o inspetor Freewell. Há fumaça. O senhor Vane está queimando os papéis. Ele vê você, pega uma bicicleta e foge pela neblina!
? skill | chase | e_vanegone | Take another bicycle and follow him | Pegar outra bicicleta e ir atrás dele
? luck | chase | e_vanegone | Go down a small street and wait for him | Descer uma ruazinha e esperar por ele

# chase | road | vane | _vane *vane
You ride faster and faster. At the bridge, Mr Vane turns his head to look at you, and he does not see the policeman's horse. He flies over it and he falls into a cart of fish!
~ Você pedala cada vez mais rápido. Na ponte, o senhor Vane vira a cabeça para olhar você e não vê o cavalo do policial. Ele voa por cima e cai em uma carroça de peixes!
> bothtrial | Take him to the judge, with the fish | Levá-lo ao juiz, com os peixes

# trial | court | judge |
It is Monday morning. The judge looks at you over his glasses.
'Mr Pound, this man says that he is only a poor sailor. What can you show me?'
You open your bag and you put your clues on the table.
~ É segunda-feira de manhã. O juiz olha para você por cima dos óculos.
"Senhor Pound, este homem diz que é só um pobre marinheiro. O que o senhor pode me mostrar?"
Você abre a mala e põe as pistas na mesa.
> e_justice | Show the judge all your clues | Mostrar ao juiz todas as pistas | clues>=5
> e_prison | Show him the few clues that you have | Mostrar as poucas pistas que você tem | clues>=3&clues<5
> e_free | You only have a knife and a story | Você só tem uma faca e uma história | clues<3
> e_freewell | Let Inspector Freewell speak for you | Deixar o inspetor Freewell falar por você | clues>=3

# bothtrial | court | judge |
Dorn and Vane are in front of the judge. Each man points at the other man. 'It was his idea!' they shout.
The room is full. Annie is there too, in a chair, with Jack Reed and Rosy.
~ Dorn e Vane estão diante do juiz. Cada um aponta para o outro. "Foi ideia dele!", eles gritam.
A sala está cheia. Annie também está lá, em uma cadeira, com Jack Reed e Rosy.
> e_best | Ask Annie to speak | Pedir que a Annie fale | clues>=5
> e_both | Tell the judge the story | Contar a história ao juiz
> e_rosy | Ask Rosy to help you | Pedir ajuda à Rosy | _rosyfriend

# raid | deck | police | _semrelogio
There are policemen everywhere on the ship. The sailors put their hands up.
'We have him, Mr Pound!' shouts Inspector Freewell. He is holding a man with a gold earring. 'He was in a box of potatoes!'
~ Há policiais por todo o navio. Os marinheiros levantam as mãos.
"Pegamos ele, senhor Pound!", grita o inspetor Freewell. Ele está segurando um homem de brinco de ouro. "Estava em uma caixa de batatas!"
> dorndown | Look in the man's pockets | Revistar os bolsos do homem
> e_police | Shake the inspector's hand and go home | Apertar a mão do inspetor e ir para casa

# hospital | hospital | annie2 | _semrelogio
You sit next to Annie's bed. The Californian is on the sea now, and the killer is on it. In the morning, Annie opens her eyes.
'His name is Jack Dorn,' she says. 'Is it too late?'
~ Você se senta ao lado da cama de Annie. O Californian já está no mar, e o assassino está nele. De manhã, Annie abre os olhos.
"O nome dele é Jack Dorn", ela diz. "É tarde demais?"
> e_telegram | Send a telegram to the police in India | Mandar um telegrama à polícia na Índia
> e_india2 | Buy a ticket for the next ship to India | Comprar uma passagem no próximo navio para a Índia
> e_free2 | Say sorry to Annie and go home | Pedir desculpas a Annie e ir para casa

# sailed | docks | ship | _semrelogio _sea
You hear the bells of London. It is midnight! Far away on the river, a big ship is going out to sea. You can read the name with difficulty: CALIFORNIAN.
~ Você ouve os sinos de Londres. É meia-noite! Ao longe, no rio, um grande navio está indo para o mar. Dá para ler o nome com dificuldade: CALIFORNIAN.
> train | Take the last train to Gravesend | Pegar o último trem para Gravesend
> hospital | Go to the hospital and talk to Annie | Ir ao hospital falar com a Annie
> e_free2 | Go home | Ir para casa

# e_chair | home | |
You sit in your warm chair and you read your book. In the morning you open the newspaper. 'Seventh woman dead,' it says. 'Where was Mycroft Pound?'
Nobody comes to your door again.
~ Você se senta na poltrona quentinha e lê o seu livro. De manhã, abre o jornal. "Morre a sétima mulher", ele diz. "Onde estava Mycroft Pound?"
Ninguém mais bate à sua porta.
$ lose | The Warm Chair | A poltrona quente

# e_dog | shop | mastim |
The dog is too strong. You climb over the wall and you fall into the street. Your leg is broken. You are in bed for six weeks, and in six weeks a killer can go very far.
~ O cachorro é forte demais. Você pula o muro e cai na rua. Sua perna está quebrada. Você fica seis semanas de cama, e em seis semanas um assassino vai muito longe.
$ lose | Beware of the Dog | Cuidado com o cão

# e_cellar | shop | |
You wake up in a cellar under the shop. There is no window, and nobody can hear you. Above you, a bicycle bell rings. Mr Vane is going out to work.
~ Você acorda em um porão debaixo da loja. Não há janela, e ninguém consegue ouvi-lo. Acima de você, toca uma campainha de bicicleta. O senhor Vane está saindo para trabalhar.
$ lose | Under the Shop | Debaixo da loja

# e_canada | docks | |
The two men put you in a box and they put the box on a ship. Twelve days later, somebody opens it. 'Welcome to Canada,' says a man in a big hat. It is snowing.
~ Os dois homens põem você em uma caixa e põem a caixa em um navio. Doze dias depois, alguém a abre. "Bem-vindo ao Canadá", diz um homem de chapelão. Está nevando.
$ lose | Welcome to Canada | Bem-vindo ao Canadá

# e_thames | water | |
Your arms stop moving. The lights of London are small and beautiful, and they are far away. The River Thames is very old, and it keeps a lot of secrets. Now it has one more.
~ Seus braços param de se mexer. As luzes de Londres são pequenas e bonitas, e estão longe. O rio Tâmisa é muito velho e guarda muitos segredos. Agora ele tem mais um.
$ lose | A Secret of the Thames | Um segredo do Tâmisa

# e_fogship | water | |
You look for the ship all night, but the fog is white and thick. You hear bells and voices, but you see nothing. In the morning there is only the sea.
~ Você procura o navio a noite toda, mas a neblina é branca e espessa. Ouve sinos e vozes, mas não vê nada. De manhã, só há o mar.
$ lose | Ship in the Fog | O navio na neblina

# e_bribe | home | gold |
You take the money and you go home. You buy a big house and beautiful clothes. But every November, in the fog, you hear a woman crying in the street. And you never open the window.
~ Você pega o dinheiro e vai para casa. Compra uma casa grande e roupas bonitas. Mas todo novembro, na neblina, você ouve uma mulher chorando na rua. E nunca abre a janela.
$ lose | One Thousand Pounds | Mil libras

# e_wrong | court | jackl |
Jack Hill goes to prison. Four weeks later, there is another woman in the street in Whitechapel. The newspapers are angry. Jack Hill comes home, and you never work again.
~ Jack Hill vai para a prisão. Quatro semanas depois, há outra mulher caída na rua em Whitechapel. Os jornais estão furiosos. Jack Hill volta para casa, e você nunca mais trabalha.
$ lose | The Wrong Jack | O Jack errado

# e_reed | hospital | jackm |
Annie wakes up in the hospital. 'Where is my Jack?' she asks. 'He is in prison,' says the nurse. 'Mr Pound says that he is the killer.'
'No!' cries Annie. But the real killer is already in India.
~ Annie acorda no hospital. "Onde está o meu Jack?", pergunta. "Está preso", diz a enfermeira. "O senhor Pound diz que ele é o assassino."
"Não!", grita Annie. Mas o verdadeiro assassino já está na Índia.
$ lose | The Good Jack | O Jack bom

# e_deck | deck | dorn |
The knife is very fast. The last thing you see is a gold earring in the light of the moon. In London, people read your old stories for many years. This is the only story without an answer.
~ A faca é muito rápida. A última coisa que você vê é um brinco de ouro à luz da lua. Em Londres, as pessoas leem suas velhas histórias por muitos anos. Esta é a única história sem resposta.
$ lose | The Last Case | O último caso

# e_fire | hold | fire |
You wait, and the fire grows. Dorn cannot leave, but the sailors cannot leave either. When the captain opens the door, it is too late. The killer is dead. You think about the twelve sailors every night.
~ Você espera, e o fogo cresce. Dorn não pode sair, mas os marinheiros também não. Quando o capitão abre a porta, é tarde demais. O assassino está morto. Você pensa nos doze marinheiros todas as noites.
$ lose | Twelve Sailors | Doze marinheiros

# e_free | court | dorn |
'A knife and a story,' says the judge. 'Every sailor has a knife, and every detective has a story. The man can go.'
Dorn smiles at you, touches his earring and walks out into the fog.
~ "Uma faca e uma história", diz o juiz. "Todo marinheiro tem uma faca, e todo detetive tem uma história. O homem pode ir."
Dorn sorri para você, toca o brinco e sai para a neblina.
$ lose | No Clues, No Prison | Sem pistas, sem prisão

# e_free2 | road | |
You walk home in the fog. The Whitechapel Killer is free, and somewhere on the sea he is smiling. Can you be a better detective next time?
~ Você volta para casa a pé, na neblina. O Assassino de Whitechapel está livre e, em algum lugar do mar, está sorrindo. Você consegue ser um detetive melhor da próxima vez?
$ lose | The Killer Is Free | O assassino está livre

# e_cold | street | |
You are so cold that you cannot feel your feet. You sit down in a doorway for a minute, only for a minute. The fog is soft and white. In the morning, a policeman finds you.
~ Você está com tanto frio que não sente os pés. Senta-se na entrada de uma casa por um minuto, só um minuto. A neblina é macia e branca. De manhã, um policial encontra você.
$ lose | The Fog Takes You | A neblina leva você

# e_dead | street | |
You are hurt and very tired, and your legs cannot carry you. The famous detective falls in a London street. This time, there is nobody to call Mycroft Pound.
~ Você está ferido e muito cansado, e as pernas não o carregam mais. O famoso detetive cai em uma rua de Londres. Desta vez, não há ninguém para chamar Mycroft Pound.
$ lose | The Detective Falls | O detetive cai

# e_vanegone | road | |
Mr Vane is gone. Dorn goes to prison, and the streets are safe again. But one year later, you get a postcard from Paris. There is no name on it, only a picture of a bicycle.
~ O senhor Vane sumiu. Dorn vai para a prisão, e as ruas estão seguras de novo. Mas, um ano depois, você recebe um cartão-postal de Paris. Não há nome, só o desenho de uma bicicleta.
$ mid | A Postcard from Paris | Um cartão de Paris

# e_prison | court | judge |
'It is not much,' says the judge, 'but it is enough for five years.' Dorn goes to prison. You mark a day on your calendar, five years from now. You are going to be ready.
~ "Não é muito", diz o juiz, "mas é o bastante para cinco anos." Dorn vai para a prisão. Você marca um dia no calendário, daqui a cinco anos. Você vai estar pronto.
$ mid | Five Years | Cinco anos

# e_telegram | hospital | annie2 |
The telegram is faster than the ship. Three weeks later, the police in Bombay are waiting at the dock. Dorn walks off the Californian and into prison. Annie reads the news and smiles for the first time.
~ O telegrama é mais rápido que o navio. Três semanas depois, a polícia de Bombaim está esperando na doca. Dorn sai do Californian e entra na prisão. Annie lê a notícia e sorri pela primeira vez.
$ win | Faster than a Ship | Mais rápido que um navio

# e_india2 | deck | |
You travel for four weeks. In Bombay you ask, you look, you walk, and you wait. You never find Jack Dorn. But you find a new life: you teach English to children, and you tell them detective stories.
~ Você viaja por quatro semanas. Em Bombaim você pergunta, procura, anda e espera. Nunca encontra Jack Dorn. Mas encontra uma vida nova: ensina inglês a crianças e conta a elas histórias de detetive.
$ mid | The Teacher of Bombay | O professor de Bombaim

# e_freewell | court | freewell |
The inspector speaks well and Dorn goes to prison. The newspapers write: 'Inspector Freewell catches the Whitechapel Killer!' Your name is not there. You smile, and you open a new book. Quiet evenings are good too.
~ O inspetor fala bem, e Dorn vai para a prisão. Os jornais escrevem: "Inspetor Freewell prende o Assassino de Whitechapel!" O seu nome não está lá. Você sorri e abre um livro novo. Noites tranquilas também são boas.
$ mid | The Inspector's Big Day | O grande dia do inspetor

# e_police | home | freewell |
You go home before midnight and you drink a hot cup of tea. The police do the rest. It is a good night's work. But you ask yourself one question: who paid the killer?
~ Você chega em casa antes da meia-noite e toma uma xícara de chá quente. A polícia faz o resto. Foi uma boa noite de trabalho. Mas você se faz uma pergunta: quem pagou o assassino?
$ win | Home before Midnight | Em casa antes da meia-noite

# e_justice | court | judge |
One by one, you put your clues on the table. The judge looks at them for a long time.
'This is very clear,' he says. 'Mr Dorn, you are going to prison for life.' The people in the room stand up and shout your name.
~ Uma por uma, você põe as pistas na mesa. O juiz as olha por muito tempo.
"Isto está muito claro", ele diz. "Senhor Dorn, o senhor vai para a prisão pelo resto da vida." As pessoas na sala se levantam e gritam o seu nome.
$ win | Justice | Justiça

# e_india | deck | dornrope |
You stay on the ship and you watch Dorn day and night. The sun is hot and the sea is blue. In Bombay you give him to the police, and you ride an elephant. Then you go home, with a brown face and a very good story.
~ Você fica no navio e vigia Dorn dia e noite. O sol é quente e o mar é azul. Em Bombaim, você o entrega à polícia e anda de elefante. Depois volta para casa, com o rosto bronzeado e uma história muito boa.
$ win | The Detective and the Elephant | O detetive e o elefante

# e_both | court | judge |
The judge listens to you, and then he sends the two men to prison. The false money burns in a big fire behind the police station. London sleeps well tonight.
~ O juiz ouve você e depois manda os dois homens para a prisão. O dinheiro falso queima em uma grande fogueira atrás da delegacia. Londres dorme bem esta noite.
$ win | The Head and the Hand | A cabeça e a mão

# e_rosy | home | rosy |
Rosy speaks without fear, and the two men go to prison. The next morning there is a knock at your door.
'I am good with people, and I know every street,' says Rosy. 'You need a partner.'
Now there is a new name on your door: POUND AND ROSE, DETECTIVES.
~ Rosy fala sem medo, e os dois homens vão para a prisão. Na manhã seguinte, alguém bate à sua porta.
"Sou boa com as pessoas e conheço todas as ruas", diz Rosy. "O senhor precisa de uma parceira."
Agora há um nome novo na sua porta: POUND E ROSE, DETETIVES.
$ win | Pound and Rose | Pound e Rose

# e_best | court | wedding |
Annie stands up. Her voice is quiet, but everybody hears it. She tells the judge about the money, the knife and the fog. The two men go to prison for life.
In spring, you are at a wedding. Annie and Jack Reed are dancing. 'Thank you, Mr Pound,' she says. No criminal is safe in London when you are at work!
~ Annie se levanta. A voz dela é baixa, mas todos ouvem. Ela conta ao juiz sobre o dinheiro, a faca e a neblina. Os dois homens vão para a prisão pelo resto da vida.
Na primavera, você está em um casamento. Annie e Jack Reed estão dançando. "Obrigada, senhor Pound", ela diz. Nenhum criminoso está seguro em Londres quando você está trabalhando!
$ win | The Whole Truth | Toda a verdade
`;
