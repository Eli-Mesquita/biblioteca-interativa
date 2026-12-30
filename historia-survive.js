/* SURVIVE! — texto novo, em inglês A1-A2, a partir da premissa da história de Helen Brooke. Formato: ver historia-londres.js.
   efeitos: walk = uma caminhada (gasta comida, água e calor, com o clima do dia) · camp = dá para acampar aqui */
const SURVIVE=String.raw`
# plane | cockpit | |
Your name is Chris, and you are a young pilot. You are in a small plane above the Rocky Mountains. It is winter, and everything below you is white.
Suddenly the engine makes a strange noise. Then it stops. The radio does not work, and nobody knows where you are. The plane is going down!
~ Seu nome é Chris, e você é piloto. Você está em um avião pequeno, sobre as Montanhas Rochosas. É inverno, e tudo lá embaixo está branco.
De repente, o motor faz um barulho estranho. Depois para. O rádio não funciona, e ninguém sabe onde você está. O avião está caindo!
> snow | Turn left, to the deep snow | Virar à esquerda, para a neve funda
? skill | trees | e_trees | Turn right, to the trees | Virar à direita, para as árvores
> lakeland | Fly over the hill and look for a flat place | Passar por cima do morro e procurar um lugar plano | pilot

# snow | wreck | plane |
The plane hits the snow and it stops. You are alive! But you are at the top of a mountain, it is evening, and it is very cold. There is a hole in the side of the plane.
~ O avião bate na neve e para. Você está com vida! Mas está no alto de uma montanha, está anoitecendo e faz muito frio. Há um buraco na lateral do avião.
> bag | Look for useful things in the plane | Procurar coisas úteis no avião

# trees | wreck | plane | stamina-5
The trees break the plane, but they also stop it. You hit your head, and there is blood on your face. You climb out slowly. It is evening, and the wind is very cold.
~ As árvores quebram o avião, mas também o fazem parar. Você bate a cabeça, e há sangue no seu rosto. Você sai devagar. Está anoitecendo, e o vento é muito frio.
> bag | Look for useful things in the plane | Procurar coisas úteis no avião

# lakeland | wreck | plane | luck+1
You see a long white field and you land there. The plane stops softly. You are a very good pilot! But now the engine is dead, the sun is going down, and you are alone in the mountains.
~ Você vê um campo branco e comprido e pousa ali. O avião para suavemente. Você pilota muito bem! Mas agora o motor morreu, o sol está se pondo, e você está a sós nas montanhas.
> bag | Look for useful things in the plane | Procurar coisas úteis no avião

# bag | wreck | bag | pack
There are some things behind your seat. Your bag is small, and the snow is deep. You cannot carry everything. What do you need to stay alive?
~ Há algumas coisas atrás do seu banco. Sua mochila é pequena, e a neve é funda. Não dá para levar tudo. Do que você precisa para continuar com vida?
> night1 | Close the bag and think | Fechar a mochila e pensar

# night1 | wreck | plane |
It is almost night. The wind is singing in the hole of the plane. You can stay here, or you can go down to the trees before it is dark.
~ É quase noite. O vento canta no buraco do avião. Você pode ficar aqui ou descer até as árvores antes de escurecer.
> radio | Try to repair the radio | Tentar consertar o rádio
> inplane | Sleep in the plane | Dormir no avião
> slope | Walk down to the trees | Descer a pé até as árvores
> drink | Drink the whisky to get warm | Beber o uísque para se aquecer | whisky

# radio | cockpit | radio | warm-1
You open the radio. There are a lot of small wires, red, blue and yellow. One of them is broken.
~ Você abre o rádio. Há muitos fiozinhos, vermelhos, azuis e amarelos. Um deles está quebrado.
? skill | radiook | radiobad | Join the two pieces of the red wire | Juntar os dois pedaços do fio vermelho | !pilot
> radiook | You know this radio. Repair it | Você conhece este rádio. Consertar | pilot
> night1 | Leave it and think again | Deixar para lá e pensar de novo

# radiobad | cockpit | radio | stamina-1
There is a small blue light, and then there is smoke. The radio is dead now, and your fingers hurt.
~ Há uma luzinha azul e depois fumaça. O rádio morreu de vez, e seus dedos doem.
> inplane | Sleep in the plane | Dormir no avião
> slope | Walk down to the trees | Descer a pé até as árvores

# radiook | cockpit | radio |
The radio makes a noise. You can hear a woman, but she is very far away.
'Who... speaking?' she asks. 'Where...?' You have only a few seconds. What do you say?
~ O rádio faz um barulho. Dá para ouvir uma mulher, mas ela está muito longe.
"Quem... falando?", ela pergunta. "Onde...?" Você só tem alguns segundos. O que você diz?
q radio2 | radio3 | My plane is down near the white peak! | Diga que o seu avião caiu perto do pico branco. | Tell the woman about your plane. Where is it?

# radio2 | cockpit | radio | _called luck+1
'White peak... understood... helicopter... two days...' says the woman. Then there is only noise. But somebody knows! Now you must stay alive for two days.
~ "Pico branco... entendido... helicóptero... dois dias...", diz a mulher. Depois só há chiado. Mas alguém sabe! Agora você precisa sobreviver por dois dias.
> inplane | Sleep in the plane | Dormir no avião
> slope | Walk down to the trees | Descer a pé até as árvores

# radio3 | cockpit | radio |
'I... not understand...' says the woman, and then the radio stops. You try again and again, but it is dead.
~ "Eu... não entendi...", diz a mulher, e o rádio para. Você tenta de novo e de novo, mas ele morreu.
> inplane | Sleep in the plane | Dormir no avião
> slope | Walk down to the trees | Descer a pé até as árvores

# drink | wreck | bottle | -whisky
You drink a little, and your mouth is hot. You drink a little more. You do not feel the cold now, and you want to close your eyes. It is a bad idea to sleep here.
~ Você bebe um pouco, e a boca fica quente. Bebe mais um pouco. Agora não sente o frio e quer fechar os olhos. É má ideia dormir aqui.
? luck | slope | e_whisky | Stand up and hit your face with snow | Levantar-se e esfregar neve no rosto
> e_whisky | Close your eyes for five minutes | Fechar os olhos por cinco minutos

# inplane | wreck | plane | warm-3 food-1
You sit in the plane all night. The wind comes in, and there is ice on your hair. You do not sleep. When the sun comes up, you can move your hands again, but slowly.
~ Você passa a noite no avião. O vento entra, e há gelo no seu cabelo. Você não dorme. Quando o sol nasce, consegue mexer as mãos de novo, mas devagar.
> fourdays | Stay near the plane and wait for help | Ficar perto do avião e esperar ajuda
> slope | Walk down to the trees | Descer a pé até as árvores
> ridge | Climb to the top and look around | Subir até o alto e olhar em volta | climber

# fourdays | wreck | plane | food-2 water-2 warm-2 stamina-2
You wait for two days. You look at the sky, and the sky looks at you. There is a lot of snow, but there is no food, and the plane is as cold as a fridge.
~ Você espera por dois dias. Você olha para o céu, e o céu olha para você. Há muita neve, mas não há comida, e o avião está frio como uma geladeira.
> e_waited | There is a noise in the sky! | Há um barulho no céu! | _called
> slope | Nobody is coming. Go down the mountain | Ninguém vem. Descer a montanha | !_called

# slope | slope | | walk
You walk down the mountain. The snow comes up to your knees. Below you there is a dark forest. The wind is getting stronger, and the snow starts to fall.
~ Você desce a montanha. A neve chega aos joelhos. Lá embaixo há uma floresta escura. O vento está ficando mais forte, e começa a nevar.
> forest | Go into the forest | Entrar na floresta
? skill | forest | slide | Sit down and slide to the trees. It is quicker | Sentar e escorregar até as árvores. É mais rápido
> forest | Tie the rope to a tree and go down safely | Amarrar a corda em uma árvore e descer com segurança | rope | luck+1

# slide | slope | | stamina-4
You go faster and faster. You cannot stop! You hit a rock and you turn over three times. When you stop, you are near the trees, but your back hurts a lot.
~ Você vai cada vez mais rápido. Não consegue parar! Bate em uma pedra e rola três vezes. Quando para, está perto das árvores, mas as costas doem muito.
> forest | Go into the forest | Entrar na floresta

# forest | forest | | camp
It is quiet in the forest. The trees are tall and the wind cannot come in. There is some dry wood under the trees. This is a good place for a camp.
~ A floresta é silenciosa. As árvores são altas, e o vento não entra. Há lenha seca debaixo das árvores. É um bom lugar para acampar.
> wolves | Stay here for the night | Passar a noite aqui
> split | Walk on. There is still a little light | Continuar. Ainda há um pouco de luz | | walk

# wolves | night | wolf |
You wake up in the dark. Something is moving between the trees. You see two yellow eyes, and then four, and then six. Wolves! The biggest one comes nearer.
~ Você acorda no escuro. Alguma coisa se mexe entre as árvores. Você vê dois olhos amarelos, depois quatro, depois seis. Lobos! O maior chega mais perto.
> wolves2 | Take some fire and shout | Pegar um pedaço de madeira em chamas e gritar | _fire
! wolfdown | e_wolves |  | The big wolf | O lobo grande | 10 | 12 | wolf
? luck | wolves2 | wolfbite | Stand up tall and do not run | Ficar de pé e não correr
> wolfgift | Give it some food | Dar comida a ele | bananas | -bananas

# wolfbite | night | wolf | stamina-4
The wolf jumps and it bites your leg. You hit it with a piece of wood, and it goes back into the dark. You do not sleep again.
~ O lobo pula e morde a sua perna. Você bate nele com um pedaço de madeira, e ele volta para o escuro. Você não dorme mais.
> split | Walk on in the morning | Seguir viagem de manhã | | walk

# wolfdown | night | wolf | luck+1 warm+2
The big wolf is dead, and the others run away. You feel sorry for it. But its fur is thick and warm, and you put it around your neck.
~ O lobo grande está morto, e os outros fogem. Você sente pena dele. Mas o pelo é grosso e quente, e você o põe em volta do pescoço.
> split | Walk on in the morning | Seguir viagem de manhã | | walk

# wolves2 | night | | luck+1
The wolves look at you for a long time. You do not move your eyes. Then, one by one, they turn and go away. Your heart is very loud.
~ Os lobos olham para você por muito tempo. Você não desvia os olhos. Então, um por um, eles se viram e vão embora. Seu coração bate muito alto.
> split | Walk on in the morning | Seguir viagem de manhã | | walk

# wolfgift | night | wolf | _wolffriend luck+1
The wolf smells the banana and looks at you. It has a funny face. It eats the banana, and then it lies down near your feet. This wolf is wearing an old collar. It is a dog!
~ O lobo cheira a banana e olha para você. Faz uma cara engraçada. Come a banana e depois se deita perto dos seus pés. Este lobo está usando uma coleira velha. É um cachorro!
> split | Walk on with your new friend | Seguir com seu novo amigo | | walk

# split | valley | |
You come out of the trees. In front of you there is a black hole in the mountain. It is an old tunnel. On the left there is a valley full of rocks. On the snow you can see the tracks of a big animal.
~ Você sai de entre as árvores. À sua frente há um buraco preto na montanha. É um túnel antigo. À esquerda há um vale cheio de pedras. Na neve dá para ver as pegadas de um animal grande.
> tunnel | Go into the tunnel | Entrar no túnel
> valley | Go down the valley | Descer o vale | | walk
> bear | Follow the tracks | Seguir as pegadas
> dogway | Follow the dog. It wants to show you something | Seguir o cachorro. Ele quer mostrar alguma coisa | _wolffriend
> mapway | Look at the map | Olhar o mapa | map
> ridge | Climb the mountain and look around | Subir a montanha e olhar em volta | climber | walk

# mapway | valley | map | luck+1 _known
You open the map. Here is the tunnel, and it is an old gold mine. Here is the lake, and there is a river after it. And there, near the river, is a small black square. It is a cabin!
~ Você abre o mapa. Aqui está o túnel, e é uma antiga mina de ouro. Aqui está o lago, e há um rio depois dele. E ali, perto do rio, há um quadradinho preto. É uma cabana!
> cabin | Walk to the cabin by the short way | Ir à cabana pelo caminho mais curto | | walk
> tunnel | Go into the gold mine | Entrar na mina de ouro

# dogway | forest | dog | walk food+1
The dog runs, stops, and looks back at you. It finds a dead rabbit under the snow, and you eat together. Then it runs on. There is smoke above the trees!
~ O cachorro corre, para e olha para você. Ele encontra um coelho morto debaixo da neve, e vocês comem juntos. Depois ele continua a correr. Há fumaça acima das árvores!
> cabin | Follow the dog to the smoke | Seguir o cachorro até a fumaça

# tunnel | tunnel | |
You walk into the tunnel. The wind stops, but it is very dark. You can feel some old metal rails under your feet.
~ Você entra no túnel. O vento para, mas está muito escuro. Dá para sentir trilhos velhos de metal debaixo dos pés.
> mine | Use your lighter. There is an old lamp here | Usar o isqueiro. Há uma lamparina velha aqui | lighter | +lamp
? luck | mine | tunnelfall | Walk on in the dark, with one hand on the wall | Continuar no escuro, com uma mão na parede | !lighter
> split | Go back out | Voltar para fora

# tunnelfall | tunnel | | stamina-3
There is no floor! You fall two metres and you hit your arm. You climb back up slowly. This is a bad place without a light.
~ Não há chão! Você cai dois metros e bate o braço. Sobe de volta devagar. Este é um lugar ruim sem uma luz.
> split | Go back to the valley | Voltar para o vale

# mine | tunnel | hole | warm+1
You are in an old gold mine. There is a big hole in the floor, and an old rope is going down into it. You can hear water at the bottom. On the wall somebody wrote: 'DO NOT USE THE ROPE'.
~ Você está em uma antiga mina de ouro. Há um grande buraco no chão, e uma corda velha desce por ele. Dá para ouvir água no fundo. Na parede alguém escreveu: "NÃO USE A CORDA".
> e_rope | Go down the old rope | Descer pela corda velha
> cave | Use your own rope | Usar a sua própria corda | rope
? skill | cave | minefall | Climb down the rocks | Descer pelas pedras
> split | Go back to the valley | Voltar para o vale

# minefall | tunnel | | stamina-5
Your foot slips. You fall, and you hit one rock after another. When you open your eyes, you are at the bottom. Nothing is broken, but everything hurts.
~ Seu pé escorrega. Você cai e bate em uma pedra depois da outra. Quando abre os olhos, está no fundo. Nada está quebrado, mas tudo dói.
> cave | Stand up slowly | Levantar-se devagar

# cave | cave | miner | water+3
You are in a big cave with a small river in it. The water is clean and you drink a lot. Near the wall there is an old skeleton with a hat. Next to it there is a box. It is full of gold!
~ Você está em uma caverna grande, com um riozinho. A água é limpa, e você bebe bastante. Perto da parede há um velho esqueleto de chapéu. Ao lado dele há uma caixa. Está cheia de ouro!
> cave2 | Take one small piece of gold | Pegar um pedacinho de ouro | | *gold
> cave2 | Take all the gold. It is very heavy | Pegar todo o ouro. É muito pesado | | *gold _heavy
> cave2 | Leave the gold and say goodbye to the miner | Deixar o ouro e se despedir do minerador | | luck+1

# cave2 | cave | |
There are two ways out. The river goes under a low rock, and you can see a green light there. On the other side there is a ladder. It goes up and up.
~ Há duas saídas. O rio passa por baixo de uma pedra baixa, e dá para ver uma luz verde ali. Do outro lado há uma escada de mão. Ela sobe e sobe.
> e_gold | Swim under the rock with your heavy bag | Nadar por baixo da pedra com a mochila pesada | _heavy
? skill | river | e_under | Swim under the rock | Nadar por baixo da pedra | !_heavy | warm-3
? luck | cabin | ladderfall | Go up the ladder | Subir a escada

# ladderfall | cave | | stamina-4 -_heavy
The ladder is old, and it breaks. You fall into the cold river, and your bag opens. If you had a lot of gold, it is now under the water. But you see some steps in the rock!
~ A escada é velha e se quebra. Você cai no rio gelado, e a mochila se abre. Se você tinha muito ouro, agora ele está debaixo da água. Mas você vê uns degraus na pedra!
> cabin | Go up the steps | Subir os degraus

# valley | valley | |
It is difficult to walk between the rocks. After an hour your legs are tired. Above you there is a lot of snow on the mountain, and it is making small noises.
~ É difícil andar entre as pedras. Depois de uma hora, suas pernas estão cansadas. Acima de você há muita neve na montanha, e ela está fazendo uns barulhinhos.
> valley2 | Walk on slowly and quietly | Continuar devagar e em silêncio
> avalanche | Shout for help | Gritar por socorro
> tunnel | Go back and try the tunnel | Voltar e tentar o túnel

# avalanche | slope | snowfall |
'HELP!' you shout. 'Help... help... help...' say the mountains. Then there is a noise like a train. The snow is coming down!
~ "SOCORRO!", você grita. "Socorro... socorro... socorro...", dizem as montanhas. Então há um barulho de trem. A neve está descendo!
? skill | valley2 | e_avalanche | Run to a big rock | Correr para trás de uma pedra grande
? luck | valley2 | e_avalanche | Swim in the snow with your arms | Nadar na neve com os braços

# valley2 | forest | | walk camp
You are a long way down the valley now, and it is almost night again. There are some small trees and some dry wood here.
~ Você já desceu bastante o vale, e é quase noite de novo. Há umas arvorezinhas e lenha seca aqui.
> fruit | Go on through the trees | Continuar por entre as árvores
> bear | Follow some animal tracks | Seguir umas pegadas de animal

# bear | forest | bear |
You follow the tracks to a big tree. You look behind it, and you see a very big brown bear. It stands up. It is taller than a door. You do not want to eat this animal, but perhaps it wants to eat you.
~ Você segue as pegadas até uma árvore grande. Olha atrás dela e vê um urso-pardo enorme. Ele fica de pé. É mais alto que uma porta. Você não quer comer este animal, mas talvez ele queira comer você.
> bearaway | Walk away slowly. Do not look at its eyes | Afastar-se devagar, sem olhar nos olhos dele | | luck-1
? luck | bearaway | bearhit | Run! | Correr!
! bearwin | e_bear |  | The brown bear | O urso-pardo | 12 | 14 | bear
> bearaway | Throw your bananas and go | Jogar as bananas e ir embora | bananas | -bananas

# bearhit | forest | bear | stamina-6
A bear can run faster than a horse. It hits you once, and you fly into the snow. Then it smells you, and it goes away. You were lucky: it is not hungry today.
~ Um urso corre mais rápido que um cavalo. Ele bate em você uma vez, e você voa para a neve. Depois ele o cheira e vai embora. Você teve sorte: ele não está com fome hoje.
> fruit | Stand up and walk down the mountain | Levantar-se e descer a montanha

# bearaway | forest | |
You walk back, one step at a time. The bear watches you. Then it sits down and closes its eyes. You can breathe again.
~ Você recua, um passo de cada vez. O urso observa. Depois ele se senta e fecha os olhos. Você pode respirar de novo.
> fruit | Walk down the mountain | Descer a montanha

# bearwin | forest | bear | food=8 luck+2 *claw
The bear is dead. You cannot believe it. You sit in the snow and your hands shake. There is meat here for many days. You take a claw to remember this day.
~ O urso está morto. Você não consegue acreditar. Senta-se na neve, com as mãos tremendo. Há carne aqui para muitos dias. Você guarda uma garra para se lembrar deste dia.
> fruit | Walk down the mountain | Descer a montanha

# fruit | forest | fruit |
You walk through the trees. You are hungry. On one of the trees you see some strange red fruit. It looks beautiful, but there are no birds near it.
~ Você caminha entre as árvores. Está com fome. Em uma das árvores você vê umas frutas vermelhas estranhas. São bonitas, mas não há pássaros perto delas.
> ill | Eat the fruit | Comer as frutas | | food+2
> lake | Do not eat it. Walk on | Não comer. Continuar andando | | walk
> goodfruit | Look at the leaves carefully | Examinar as folhas com cuidado | nurse

# goodfruit | forest | fruit | food+3 luck+1
You know this plant from your studies. The red fruit is poisonous, but the small black fruit under it is good. You eat a lot of the black fruit, and you put some in your bag.
~ Você conhece esta planta dos seus estudos. A fruta vermelha é venenosa, mas a pretinha embaixo dela é boa. Você come muitas frutas pretas e guarda algumas na mochila.
> lake | Walk on | Continuar andando | | walk

# ill | forest | | stamina-4
It is afternoon, and you feel very ill. Your stomach hurts and you cannot see well. The fruit was poisonous! You sit down in the snow. What do you need to do?
~ É de tarde, e você está passando muito mal. O estômago dói, e você não enxerga bem. A fruta era venenosa! Você se senta na neve. O que precisa fazer?
? luck | lake | e_fruit | Drink a lot of water and walk | Beber muita água e andar | | water-2
> e_fruit | Lie down and rest | Deitar-se e descansar
> lake | You are a nurse. You know what to do | Você é da enfermagem. Sabe o que fazer | nurse

# ridge | peak | |
You climb for hours. At the top, you can see everything: the forest, a white lake, a river, and a very thin line of smoke. There is somebody near the river!
~ Você sobe por horas. Lá do alto dá para ver tudo: a floresta, um lago branco, um rio e uma linha bem fina de fumaça. Há alguém perto do rio!
> cabin | Climb down on the other side, to the smoke | Descer pelo outro lado, até a fumaça | rope | walk
? skill | cabin | e_fall | Climb down without a rope | Descer sem corda | | walk
> peakfire | Make a fire here, at the top | Fazer uma fogueira aqui no alto | lighter
> split | Go back down | Descer de volta | | walk

# peakfire | peak | fire | warm+1
You carry wood to the top, and you light a small fire. The wind is very strong. You wait for a helicopter, for a plane, for anything.
~ Você leva lenha até o alto e acende uma fogueirinha. O vento é muito forte. Você espera um helicóptero, um avião, qualquer coisa.
? luck | e_peak | ridge | Wait one more hour | Esperar mais uma hora | | warm-2
> ridge | Put out the fire and look for a way down | Apagar o fogo e procurar um caminho para descer

# lake | lake | |
Suddenly the trees stop, and you see a big white lake. It is all ice. On the other side there is a dark line. Is it a road?
~ De repente as árvores acabam, e você vê um grande lago branco. É tudo gelo. Do outro lado há uma linha escura. Será uma estrada?
> ice | Walk across the ice. It is quicker | Atravessar o gelo. É mais rápido
> shore | Walk around the lake | Dar a volta no lago | | walk

# ice | lake | |
You walk carefully onto the ice. After a hundred metres, it begins to move under your feet. You hear a noise like breaking glass.
~ Você pisa no gelo com cuidado. Depois de cem metros, ele começa a se mexer debaixo dos seus pés. Você ouve um barulho de vidro quebrando.
> shore | Go back slowly and walk around the lake | Voltar devagar e dar a volta no lago | | walk
? luck | road | icewater | Go on across the lake | Continuar atravessando o lago
? skill | road | icewater | Lie down and move like a snake | Deitar-se e se arrastar como uma cobra

# icewater | lake | icehole | warm-4 stamina-3
The ice breaks and you fall into the black water! It is so cold that it hurts. You see the light above you.
~ O gelo se quebra e você cai na água preta! Está tão fria que dói. Você vê a luz acima de você.
? skill | shore | e_ice | Climb out onto the ice | Subir de volta no gelo
> shore | Throw the rope around a tree on the shore | Jogar a corda em volta de uma árvore na margem | rope
> shore | The dog has your coat! Hold on! | O cachorro segura o seu casaco! Aguente firme! | _wolffriend

# shore | lake | | camp
You walk along the shore. After five kilometres you find a river. The water comes out of the lake and goes down a green valley. There is wood here, and there are no wolves.
~ Você caminha pela margem. Depois de cinco quilômetros, encontra um rio. A água sai do lago e desce um vale verde. Há lenha aqui, e não há lobos.
> river | Walk down the river | Descer o rio a pé | | walk

# river | river | | water+3
The river is fast and clean. You can see silver fish in the water, and there are some long pieces of wood near the bank. You are very hungry now.
~ O rio é rápido e limpo. Dá para ver peixes prateados na água, e há uns troncos compridos perto da margem. Você está com muita fome agora.
? skill | fish | fishfall | Try to catch a fish | Tentar pegar um peixe | !_fished
> raft | Make a raft with the wood and the rope | Fazer uma jangada com a madeira e a corda | rope
> heli | Sleep under the trees near the river | Dormir debaixo das árvores perto do rio | | warm-1
> cabin | Look for the black square on your map | Procurar o quadradinho preto do mapa | _known

# fish | river | fish | food+4 _fished
You stand in the cold water and you wait. One... two... now! You have a big silver fish, and then another one. If you can make a fire, this is going to be the best dinner of your life.
~ Você fica de pé na água fria e espera. Um... dois... já! Você pega um grande peixe prateado e depois mais um. Se conseguir fazer fogo, este vai ser o melhor jantar da sua vida.
> fishcamp | Go to the trees and make a camp | Ir até as árvores e acampar

# fishfall | river | | warm-2 stamina-1 _fished
The fish are fast, and the stones are wet. You fall into the river. You climb out with cold feet and an empty hand.
~ Os peixes são rápidos, e as pedras estão molhadas. Você cai no rio. Sai com os pés gelados e as mãos vazias.
> fishcamp | Go to the trees and make a camp | Ir até as árvores e acampar

# fishcamp | forest | | camp
You find a dry place under the trees. The river sings, and the stars are very big. You make a small house with some branches.
~ Você encontra um lugar seco debaixo das árvores. O rio canta, e as estrelas são enormes. Você faz uma casinha com alguns galhos.
> heli | Sleep until morning | Dormir até de manhã
> river | Go back to the river | Voltar para o rio

# heli | sky | heli | food-1 water-1
You wake up early. There is a loud noise in the sky, and you run out. It is a helicopter! You can see it, but it cannot see you because of the trees. It is going away!
~ Você acorda cedo. Há um barulho alto no céu, e você corre para fora. É um helicóptero! Você o vê, mas ele não vê você por causa das árvores. Está indo embora!
> shout | Shout and wave your arms | Gritar e acenar com os braços
> runheli | Run after the helicopter | Correr atrás do helicóptero
> bigfire | Make a big fire | Fazer uma fogueira grande | lighter
> mirror | Use a piece of glass from the plane and the sun | Usar um caco de vidro do avião e o sol | pilot
> sleepmore | Go back to sleep. You are very tired | Voltar a dormir. Você está com muito sono

# shout | sky | heli |
You shout and you wave your arms. The helicopter turns, and it comes back for a minute. You can see a man with a red hat! Then it goes up over the mountain.
~ Você grita e acena com os braços. O helicóptero vira e volta por um minuto. Dá para ver um homem de boné vermelho! Depois ele sobe por cima da montanha.
> runheli | Run after it | Correr atrás dele
> bigfire | Make a big fire now | Fazer uma fogueira grande agora | lighter
> road | Walk down the river | Continuar descendo o rio | | walk

# runheli | slope | | walk walk
You run up the mountain. You run, you walk, and then you can only stand. The sky is empty. It was a bad idea, and now you are cold and hungry.
~ Você corre montanha acima. Corre, anda e depois mal consegue ficar de pé. O céu está vazio. Foi má ideia, e agora você está com frio e com fome.
> road | Go down on the other side | Descer pelo outro lado | | walk
> river | Go back to the river | Voltar para o rio

# sleepmore | night | | warm+1 food-1
You sleep, and you dream about hot soup. When you wake up, the sky is quiet and the helicopter is gone. There is only the river now.
~ Você dorme e sonha com sopa quente. Quando acorda, o céu está quieto, e o helicóptero sumiu. Agora só resta o rio.
> road | Walk down the river | Descer o rio a pé | | walk
> river | Go back to the water and drink | Voltar para a água e beber

# mirror | sky | heli |
The sun is on your side of the valley. You turn the glass, and a small bright light jumps on the trees, on the rocks, and then on the helicopter. One, two, three times!
~ O sol está do seu lado do vale. Você vira o vidro, e uma luzinha forte pula nas árvores, nas pedras e depois no helicóptero. Uma, duas, três vezes!
? skill | e_mirror | road | Keep the light on the window of the helicopter | Manter a luz na janela do helicóptero

# bigfire | sky | fire |
You put wet branches on the fire, and there is a lot of black smoke. It goes up into the sky like a tall tree. You must not stop now.
~ Você põe galhos molhados na fogueira, e sobe muita fumaça preta. Ela vai para o céu como uma árvore alta. Você não pode parar agora.
> waitfire | Wait and watch the sky | Esperar e olhar o céu
> toobig | Put the whisky on the fire | Jogar o uísque no fogo | whisky | -whisky

# waitfire | sky | fire | food-1 water-1 warm+2
You wait all day. Your eyes are red from the smoke. Is that a noise, or is it only the wind?
~ Você espera o dia todo. Seus olhos estão vermelhos por causa da fumaça. Aquilo é um barulho ou é só o vento?
> e_heli | It is the helicopter. It is coming back! | É o helicóptero. Está voltando! | _called
? luck | e_heli | road | Listen carefully | Escutar com atenção | !_called

# toobig | forest | fire |
The whisky makes a big blue flame. The fire jumps onto a tree, and then onto another tree. It is much too big! Everybody in the mountains can see it, but it is coming to you.
~ O uísque faz uma grande chama azul. O fogo pula para uma árvore e depois para outra. Está grande demais! Todo mundo nas montanhas consegue vê-lo, mas ele vem na sua direção.
> e_forestfire | Stand in the river and wait for help | Ficar dentro do rio e esperar ajuda
? luck | road | e_burn | Run through the smoke | Correr pela fumaça

# raft | river | raft |
You tie the wood together. The raft is ugly, but it swims! You sit on it, and the river takes you. The mountains go past. Then you hear a loud noise in front of you, and the water is white.
~ Você amarra os troncos. A jangada é feia, mas flutua! Você se senta nela, e o rio leva você. As montanhas vão passando. Então você ouve um barulho forte à frente, e a água está branca.
? skill | rapids | e_rapids | Go through the white water | Atravessar a água branca
> road | Jump off and walk | Pular e seguir a pé | | walk

# rapids | river | raft | water+2 warm-2 stamina-1
Left! Right! Left! The raft hits a rock and turns around. You are wet from head to foot, but you are laughing. The river is quiet again, and there are small lights on the bank.
~ Esquerda! Direita! Esquerda! A jangada bate em uma pedra e gira. Você está com água da cabeça aos pés, mas está rindo. O rio se acalma de novo, e há luzinhas na margem.
> e_raft | Go to the lights | Ir até as luzes
> road | Stop here and look for a road | Parar aqui e procurar uma estrada

# cabin | cabin | | _cabin
There is a small wooden cabin between the trees. A thin line of smoke comes from the roof. You knock at the door, but nobody answers. Then you hear a weak voice: 'Help me...'
~ Há uma cabaninha de madeira entre as árvores. Uma linha fina de fumaça sai do telhado. Você bate à porta, mas ninguém responde. Então ouve uma voz fraca: "Ajude-me..."
> sam | Open the door and go in | Abrir a porta e entrar
> road | You are afraid. Walk on | Você está com medo. Seguir em frente | | walk

# sam | cabin2 | sam | warm+4
An old hunter is lying on the floor. His name is Sam, and his leg is broken. There is a fire, a table and a big box of food.
'Three days,' he says. 'I am here for three days. My snowmobile is outside, but I cannot drive.' What do you ask him first?
~ Um velho caçador está caído no chão. O nome dele é Sam, e ele está com a perna quebrada. Há uma lareira, uma mesa e uma caixa grande de comida.
"Três dias", ele diz. "Faz três dias que estou aqui. Minha moto de neve está lá fora, mas não consigo dirigir." O que você pergunta primeiro?
q sam2 | sam3 | How can I help you? | Pergunte como você pode ajudá-lo. | You want to help Sam. Ask him.
> greedy | Eat his food first | Comer a comida dele primeiro | | food=8

# greedy | cabin2 | sam | luck-2
You open the box and you eat, and eat, and eat. The old man watches you. 'You were hungry,' he says quietly. 'I am hungry too.' You feel your face go red.
~ Você abre a caixa e come, come e come. O velho observa. "Você estava com fome", ele diz baixinho. "Eu também estou." Você sente o rosto ficar vermelho.
> sam3 | Give him some food and look at his leg | Dar comida a ele e examinar a perna

# sam2 | cabin2 | sam | food=8 water=8 stamina+4 _friend
'You are a good person,' says Sam. 'Eat first. You look worse than me!' You eat soup and bread together. Then he tells you what to do, step by step, and you make two straight pieces of wood for his leg.
~ "Você é uma boa pessoa", diz Sam. "Coma primeiro. Você está com uma cara pior que a minha!" Vocês tomam sopa com pão. Depois ele explica o que fazer, passo a passo, e você prepara duas talas de madeira para a perna dele.
> snowmobile | Take Sam to the hospital on the snowmobile | Levar Sam ao hospital na moto de neve
> samradio | Look for a radio | Procurar um rádio
> e_winter | The storm is very bad. Stay for the winter | A tempestade está muito forte. Ficar durante o inverno

# sam3 | cabin2 | sam | food+4 water+4
You look at his leg, but you hurt him, and he shouts. 'Leave it!' he says. 'Take the snowmobile and get a doctor. Go down to the road. And be careful on the ice!'
~ Você examina a perna, mas o machuca, e ele grita. "Deixe!", ele diz. "Pegue a moto de neve e traga um médico. Desça até a estrada. E cuidado com o gelo!"
> snowmobile | Go down to the road on the snowmobile | Descer até a estrada na moto de neve
> snowmobile | You are a nurse. Repair the leg first | Você é da enfermagem. Cuidar da perna primeiro | nurse | _friend

# samradio | cabin2 | radio |
There is an old radio under the bed, but the battery is dead. 'There is a battery in the snowmobile,' says Sam. 'But then we cannot drive it.'
~ Há um rádio velho debaixo da cama, mas a bateria acabou. "Há uma bateria na moto de neve", diz Sam. "Mas aí não dá para usar a moto."
? skill | e_radio | e_winter | Take the battery and call for help | Pegar a bateria e pedir socorro
> snowmobile | Leave the battery and drive | Deixar a bateria e ir de moto

# snowmobile | slope | snowmobile |
The snowmobile starts with a roar. The trees fly past, and the cold wind hits your face. Suddenly there is a big hole in the snow in front of you!
~ A moto de neve liga com um ronco. As árvores passam voando, e o vento frio bate no seu rosto. De repente, há um grande buraco na neve à sua frente!
? skill | drive2 | e_crash | Drive faster and jump over the hole | Acelerar e saltar por cima do buraco
? luck | drive2 | road | Turn and stop | Virar e parar

# drive2 | snowroad | snowmobile |
You are over it! Below you there is a road, and on the road there are lights, houses and a church.
~ Você passou! Lá embaixo há uma estrada, e na estrada há luzes, casas e uma igreja.
> e_sam | Take Sam to the hospital | Levar Sam ao hospital | _friend
> e_doctor | Find a doctor for Sam | Encontrar um médico para o Sam | !_friend

# road | snowroad | | walk
There is something black and straight in front of you. You fall on your knees and you touch it. It is a road! There are no cars, and it is getting dark. Which way do you go?
~ Há algo preto e reto à sua frente. Você cai de joelhos e toca. É uma estrada! Não há carros, e está escurecendo. Para que lado você vai?
? luck | truck | roadnight | Walk down the road to the south | Seguir a estrada para o sul
? luck | truck | roadnight | Stay here and wait for a car | Ficar aqui e esperar um carro
> truck | Make a fire in the middle of the road | Fazer uma fogueira no meio da estrada | lighter
> truck | The dog hears something and runs. Follow it! | O cachorro ouve alguma coisa e corre. Siga-o! | _wolffriend

# roadnight | snowroad | | warm-2 stamina-2
It is night. No cars come. You are so tired that you want to lie down on the road and sleep. The snow is soft. It looks like a bed.
~ É noite. Não passa nenhum carro. Você tem tanto cansaço que quer se deitar na estrada e dormir. A neve é macia. Parece uma cama.
> e_road | Sleep for ten minutes | Dormir por dez minutos
? luck | truck | roadnight2 | Sing loudly and walk all night | Cantar alto e andar a noite toda

# roadnight2 | snowroad | | warm-2 stamina-2
You sing every song that you know. Then you sing them again. The night is very long. But now the sky is not black. It is blue, and then it is pink.
~ Você canta todas as músicas que conhece. Depois canta de novo. A noite é muito longa. Mas agora o céu não está preto. Está azul, e depois cor-de-rosa.
> truck | There are two lights on the road! | Há duas luzes na estrada!

# truck | snowroad | truck |
Two yellow lights come round the corner. It is a big truck! It is moving fast on the ice. Can the driver see you? You have one second to say something.
~ Duas luzes amarelas surgem na curva. É um caminhão enorme! Ele vem rápido no gelo. Será que o motorista vê você? Você tem um segundo para dizer alguma coisa.
q truck2 | trucknear | Please stop, I need help! | Peça que ele pare e diga que precisa de ajuda. | Speak to the driver. You need help.

# trucknear | snowroad | truck | stamina-2
The driver does not understand you, but he sees you at the last moment. The truck turns, and it stops in the snow. The driver jumps out. He is very angry, and then he sees your face.
~ O motorista não entende você, mas o vê no último momento. O caminhão desvia e para na neve. O motorista desce de um salto. Está muito bravo, e então vê o seu rosto.
> truck2 | Try to smile | Tentar sorrir

# truck2 | snowroad | driver | warm+4
The driver gives you a blanket and hot coffee. 'You walked out of those mountains?' he asks. 'In January? Nobody does that!'
~ O motorista lhe dá um cobertor e café quente. "Você saiu andando daquelas montanhas?", ele pergunta. "Em janeiro? Ninguém consegue isso!"
> e_rich | Show him your gold | Mostrar a ele o seu ouro | gold
> e_dog | 'I had help,' you say, and the dog jumps in | "Eu tive ajuda", você diz, e o cachorro sobe no caminhão | _wolffriend
> e_claw | Show him the claw of the bear | Mostrar a ele a garra do urso | claw
> e_truck | Sleep. You are going home | Dormir. Você está indo para casa
> e_samlost | 'There is an old man in a cabin,' you say | "Há um velho em uma cabana", você diz | _cabin&!_friend

# e_trees | wreck | plane |
The plane flies into the trees. There is a loud noise, and a white light, and then the forest is quiet again. In spring, some birds make a house in the broken wing.
~ O avião entra nas árvores. Há um barulho alto, uma luz branca, e a floresta fica quieta de novo. Na primavera, alguns pássaros fazem ninho na asa quebrada.
$ lose | The Trees Are Too Near | As árvores perto demais

# e_whisky | night | bottle |
You feel warm and happy. But whisky does not make you warm: it only makes you sleep. You are asleep when the snow covers your legs, your arms and your face.
~ Você se sente bem e com calor. Mas o uísque não esquenta: só dá sono. Você está dormindo quando a neve cobre as suas pernas, os seus braços e o seu rosto.
$ lose | Five Minutes | Cinco minutos

# e_wolves | night | wolf |
There are too many eyes, and there are too many teeth. The wolves are not bad animals. They are only hungry, and winter is long.
~ Há olhos demais e dentes demais. Os lobos não são animais maus. Só estão com fome, e o inverno é longo.
$ lose | Winter Is Long | O inverno é longo

# e_rope | tunnel | hole |
The rope is a hundred years old. It breaks, and you fall into the dark. The last thing you think is: 'I can read English. Why did I not listen?'
~ A corda tem cem anos. Ela se rompe, e você cai na escuridão. A última coisa em que pensa é: "Eu sei ler inglês. Por que não dei ouvidos?"
$ lose | Read the Wall | Leia a parede

# e_gold | cave | gold |
The gold pulls you down. You can open the bag and swim, or you can keep the gold. You think about it for too long. Now there are two skeletons and one box of gold.
~ O ouro puxa você para baixo. Você pode abrir a mochila e nadar, ou pode ficar com o ouro. Pensa nisso por tempo demais. Agora há dois esqueletos e uma caixa de ouro.
$ lose | Too Heavy | Pesado demais

# e_under | cave | |
The rock is long, and the green light is far away. You swim, and you swim, and you need to breathe. The river goes on without you.
~ A pedra é comprida, e a luz verde está longe. Você nada, nada e precisa respirar. O rio segue sem você.
$ lose | The Green Light | A luz verde

# e_avalanche | slope | snowfall |
The snow is faster than you. Everything is white, and then everything is black. When it stops, the valley is beautiful and quiet, and there is nobody in it.
~ A neve é mais rápida que você. Tudo fica branco, e depois tudo fica preto. Quando ela para, o vale está bonito e silencioso, e não há ninguém nele.
$ lose | Do Not Shout | Não grite

# e_bear | forest | bear |
You are brave, but a bear is a bear. It does not read stories, and it does not know that you are the hero.
~ Você tem coragem, mas um urso é um urso. Ele não lê histórias e não sabe que a história é sua.
$ lose | A Bear Is a Bear | Um urso é um urso

# e_fruit | forest | fruit |
You lie down under the beautiful red tree. You get colder and colder. Now you know why there are no birds here.
~ Você se deita debaixo da bela árvore vermelha. Sente cada vez mais frio. Agora sabe por que não há pássaros aqui.
$ lose | No Birds | Sem pássaros

# e_fall | peak | |
Your hand finds nothing. For a moment you are flying again, like a pilot without a plane. The sky is very blue.
~ Sua mão não encontra nada. Por um momento você está voando de novo, pilotando sem avião. O céu está muito azul.
$ lose | Flying Again | Voando de novo

# e_ice | lake | icehole |
The hole is there, but you cannot find it. You see the sun through the ice, round and white like a coin. Then you do not see it.
~ O buraco está ali, mas você não consegue achá-lo. Você vê o sol através do gelo, redondo e branco como uma moeda. Depois não o vê mais.
$ lose | Under the Ice | Debaixo do gelo

# e_burn | forest | fire |
There is smoke in front of you and smoke behind you. You cannot see the way, and you cannot breathe. A small fire is a friend. A big fire is not.
~ Há fumaça na frente e fumaça atrás. Você não consegue ver o caminho nem respirar. Um fogo pequeno é um amigo. Um fogo grande não é.
$ lose | A Big Fire Is Not a Friend | Fogo grande não é amigo

# e_rapids | river | raft |
The river breaks your raft into five pieces. You hold one of them. Then the water takes that piece too.
~ O rio quebra a jangada em cinco pedaços. Você segura um deles. Depois a água leva esse pedaço também.
$ lose | White Water | Água branca

# e_crash | slope | snowmobile |
You fly, and the snowmobile flies too, but not in the same direction. The snow is soft at the top and very hard at the bottom.
~ Você voa, e a moto de neve também voa, mas não na mesma direção. A neve é macia em cima e muito dura embaixo.
$ lose | The Last Jump | O último salto

# e_road | snowroad | |
You sleep on the road. The first truck comes at six o'clock in the morning. It stops, and the driver gets out and takes off his hat. You were twenty minutes from a town.
~ Você dorme na estrada. O primeiro caminhão passa às seis da manhã. Ele para, e o motorista desce e tira o chapéu. Você estava a vinte minutos de uma cidade.
$ lose | Twenty Minutes | Vinte minutos

# e_cold | night | |
First your hands stop hurting, and then your feet. You are not cold now, and you know that this is a bad sign. The stars are very near. You sit down to look at them.
~ Primeiro suas mãos param de doer, depois os pés. Você não sente mais frio e sabe que isso é mau sinal. As estrelas estão muito perto. Você se senta para olhá-las.
$ lose | The Cold Wins | O frio vence

# e_hungry | forest | |
You dream about bread, rice and your mother's kitchen. You walk ten steps and you rest. Then you walk five steps. Then you only rest.
~ Você sonha com pão, arroz e a cozinha da sua mãe. Anda dez passos e descansa. Depois anda cinco passos. Depois só descansa.
$ lose | Your Mother's Kitchen | A cozinha da sua mãe

# e_thirsty | slope | |
There is snow everywhere, and snow is water. But cold snow in your mouth takes your heat away, and you did not make a fire. Your head turns, and the white world turns too.
~ Há neve por toda parte, e neve é água. Mas neve fria na boca rouba o calor do corpo, e você não fez fogo. Sua cabeça gira, e o mundo branco gira também.
$ lose | Water Everywhere | Água por toda parte

# e_dead | slope | |
You are too weak to stand. You lie on your back, and the snow falls on your face, softly, one flake at a time. The mountains do not say anything.
~ Você não tem mais forças para ficar de pé. Deita-se de costas, e a neve cai no seu rosto, de leve, um floco de cada vez. As montanhas não dizem nada.
$ lose | The Mountains Are Silent | As montanhas em silêncio

# e_forestfire | sky | fire |
You stand in the river, and the forest burns all night. Three helicopters come, and one of them takes you home. You are alive. But two thousand trees are not, and you come back every spring to plant new ones.
~ Você fica dentro do rio, e a floresta queima a noite toda. Vêm três helicópteros, e um deles leva você para casa. Você está com vida. Mas duas mil árvores não estão, e você volta toda primavera para plantar outras.
$ mid | Two Thousand Trees | Duas mil árvores

# e_winter | cabin2 | sam |
The winter is long, and Sam's stories are longer. You learn to fish, to cook, and to listen to the snow. In April, you walk down to the town together. Your family is crying and laughing. They had a photo of you, with flowers.
~ O inverno é longo, e as histórias do Sam são mais longas ainda. Você aprende a pescar, a cozinhar e a escutar a neve. Em abril, vocês descem juntos até a cidade. Sua família chora e ri. Eles tinham uma foto sua, com flores.
$ mid | A Winter with Sam | Um inverno com Sam

# e_samlost | cabin | |
The driver calls for help on his radio. They find Sam the next day. He is alive, but he loses his leg. 'You came back for me,' he says. 'Yes,' you say. But you remember the door, and his voice, and how you walked away.
~ O motorista pede socorro pelo rádio. Encontram Sam no dia seguinte. Ele está vivo, mas perde a perna. "Você voltou por mim", ele diz. "Sim", você responde. Mas você se lembra da porta, da voz dele e de como foi embora.
$ mid | The Voice behind the Door | A voz atrás da porta

# e_waited | sky | heli |
It is the helicopter! The woman on the radio sent it. 'Are you Chris?' asks a man with a red hat. You cannot speak, so you only nod. You never walked far from your plane, and that was a clever plan.
~ É o helicóptero! A mulher do rádio o mandou. "Você é Chris?", pergunta um homem de boné vermelho. Você não consegue falar, então só faz que sim com a cabeça. Você não se afastou do avião, e esse foi um plano inteligente.
$ win | Stay with the Plane | Fique perto do avião

# e_peak | peak | heli |
A small black point in the sky gets bigger and bigger. They saw your fire from sixty kilometres away! From the helicopter, you look down at the mountain. It is very beautiful, and you never want to see it again.
~ Um pontinho preto no céu fica cada vez maior. Viram a sua fogueira a sessenta quilômetros de distância! Do helicóptero, você olha a montanha lá embaixo. É muito bonita, e você nunca mais quer vê-la.
$ win | The Fire on the Mountain | O fogo na montanha

# e_heli | sky | heli |
The helicopter sees your smoke and lands on the snow. You are safe! You fly to a hospital, and there is a bed, and there is soup, and there are your friends. You sleep for two days.
~ O helicóptero vê a fumaça e pousa na neve. Você se salvou! Você voa até um hospital, e lá há uma cama, há sopa e há os seus amigos. Você dorme por dois dias.
$ win | Smoke in the Sky | Fumaça no céu

# e_mirror | sky | heli |
The helicopter stops in the air. Then it answers: its light goes on and off, three times. You sit down in the snow and you laugh. A piece of glass and a little sun: that is all you needed.
~ O helicóptero para no ar. Então ele responde: a luz pisca três vezes. Você se senta na neve e ri. Um caco de vidro e um pouco de sol: era só disso que você precisava.
$ win | A Little Sun | Um pouco de sol

# e_raft | river | raft |
Some children are fishing near a small village. 'Mum!' shouts one of them. 'There is a person on some wood!' The whole village comes to look. Your raft is now in their museum.
~ Umas crianças estão pescando perto de uma aldeia. "Mãe!", grita uma delas. "Tem uma pessoa em cima de uns paus!" A aldeia inteira vem ver. A sua jangada agora está no museu deles.
$ win | The Raft in the Museum | A jangada no museu

# e_radio | cabin2 | radio |
'This is Chris,' you say. 'I am in a cabin with a man called Sam. We are near the river.' There is a long silence. 'Chris? Chris! We are coming!' The doctor arrives in one hour, and she brings a cake.
~ "Aqui é Chris", você diz. "Estou em uma cabana com um homem chamado Sam. Estamos perto do rio." Há um longo silêncio. "Chris? Chris! Estamos indo!" A médica chega em uma hora e traz um bolo.
$ win | We Are Coming! | Estamos indo!

# e_sam | hospital | sam |
The doctor says that Sam can walk again in the summer. In July, you visit him at the cabin. You go fishing, and he catches the biggest fish. 'You saved my life,' he says. 'No, Sam,' you say. 'You saved mine.'
~ A médica diz que Sam vai poder andar de novo no verão. Em julho, você o visita na cabana. Vocês vão pescar, e ele pega o maior peixe. "Você salvou a minha vida", ele diz. "Não, Sam", você responde. "Você salvou a minha."
$ win | A Friend for Life | Um amigo para a vida toda

# e_doctor | hospital | sam |
You find a doctor, and she goes up to the cabin the same night. The next day, Sam is in the bed next to yours. 'You drive like a crazy person,' he says, and he gives you half of his dessert.
~ Você encontra uma médica, e ela sobe até a cabana na mesma noite. No dia seguinte, Sam está na cama ao lado da sua. "Você dirige feito gente doida", ele diz, e lhe dá metade da sobremesa.
$ win | Half a Dessert | Metade da sobremesa

# e_dog | snowroad | dog |
The dog sleeps on your feet all the way to the town. Nobody knows its name, so you give it a new one: Banana. Every winter, when it snows, Banana sits at the window and looks at the mountains.
~ O cachorro dorme nos seus pés até a cidade. Ninguém sabe o nome dele, então você lhe dá um novo: Banana. Todo inverno, quando neva, Banana se senta à janela e olha as montanhas.
$ win | A Dog Called Banana | Um cachorro chamado Banana

# e_rich | snowroad | gold |
You sell the gold, and you buy a new plane. On its side you paint the face of an old man with a hat, because you never forget the miner. And you always, always check the engine.
~ Você vende o ouro e compra um avião novo. Na lateral, pinta o rosto de um velho de chapéu, porque nunca se esquece do minerador. E sempre, sempre confere o motor.
$ win | The Miner's Gift | O presente do minerador

# e_claw | snowroad | claw |
The driver looks at the claw, and then he looks at you. He does not speak for a long time. In every café on that road, people still tell the story of the pilot and the bear. In the story, the bear gets bigger every year.
~ O motorista olha para a garra e depois para você. Fica um bom tempo sem falar. Em todos os cafés daquela estrada, as pessoas ainda contam a história do piloto e do urso. Na história, o urso cresce a cada ano.
$ win | The Pilot and the Bear | O piloto e o urso

# e_truck | hospital | |
You sleep all the way to the town. When you wake up, you are in a white bed, and there are flowers on the table. You look out of the window at the mountains. 'Thank you for the walk,' you say.
~ Você dorme até a cidade. Quando acorda, está em uma cama branca, e há flores na mesa. Você olha as montanhas pela janela. "Valeu pela caminhada", você diz.
$ win | The Long Walk Home | A longa caminhada para casa
`;
