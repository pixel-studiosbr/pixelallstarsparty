// Pixel SDK — módulo ES para sites e jogos Web. Não contém chaves administrativas.
const CONFIG={
  "apiKey": "AIzaSyD-5atgmkdA0Z1-Ii4dQXo4XQxi8LJnXVI",
  "authDomain": "pixel-id-bd00c.firebaseapp.com",
  "projectId": "pixel-id-bd00c",
  "storageBucket": "pixel-id-bd00c.firebasestorage.app",
  "messagingSenderId": "327861589774",
  "appId": "1:327861589774:web:1d043266accfffe6f2295f",
  "measurementId": "G-GHG0QGEFT8"
};
const games = {
 'ayla-puzzle':["Ayla’s Puzzle Adventure", 4, "Combine quatro blocos|Match four blocks|Combina cuatro bloques|ブロックを4個そろえる|블록 4개 맞추기", "Faça uma reação em cadeia|Start a chain reaction|Logra una reacción en cadena|連鎖を起こす|연쇄 만들기", "Complete dez rodadas|Complete ten rounds|Completa diez rondas|10ラウンドクリア|10라운드 완료", "Mestra das combinações|Match master|Maestra de las combinaciones|連鎖マスター|조합의 달인"],
 'hyper-drive':["Road Striker: Hyper Drive", 5, "Termine uma corrida|Finish a race|Termina una carrera|レースを完走|레이스 완주", "Complete três circuitos|Complete three circuits|Completa tres circuitos|3コース完走|코스 3개 완주", "Vença uma corrida|Win a race|Gana una carrera|レースで優勝|레이스 우승", "Piloto das estrelas|Star pilot|Piloto de las estrellas|星のパイロット|별의 조종사"],
 lili:["Lili’s Adventure", 1, "Pegue um morango|Pick up a strawberry|Recoge una fresa|イチゴを取る|딸기 수집", "Conclua a primeira fase|Finish the first level|Completa el primer nivel|最初のステージをクリア|첫 스테이지 완료", "Conclua as três fases|Complete all three levels|Completa los tres niveles|3ステージクリア|세 스테이지 완료", "Rainha dos morangos|Strawberry queen|Reina de las fresas|イチゴの女王|딸기 여왕"],
 'star-swarm':["Star Swarm", 3, "Supere a primeira onda|Survive the first wave|Supera la primera oleada|最初の波を突破|첫 웨이브 돌파", "Supere cinco ondas|Survive five waves|Supera cinco oleadas|5波突破|5웨이브 돌파", "Supere dez ondas|Survive ten waves|Supera diez oleadas|10波突破|10웨이브 돌파", "Defensor da galáxia|Galaxy defender|Defensor de la galaxia|銀河の守護者|은하 수호자"],
 liora:["Aria’s Melody: Liora Chronicles", 0, "Descubra uma nascente|Find a spring|Descubre un manantial|泉を発見|샘 발견", "Atravesse a cachoeira|Cross the waterfall|Cruza la cascada|滝を渡る|폭포 건너기", "Conclua a aventura|Complete the adventure|Completa la aventura|冒険をクリア|모험 완료", "Guardião das águas|Guardian of the waters|Guardián de las aguas|水の守護者|물의 수호자"],
 'yarn-quest':["Archie & Millie: Yarn Quest", 2, "Encontre um novelo|Find a ball of yarn|Encuentra un ovillo|毛糸玉を発見|실뭉치 발견", "Encontre o osso dourado|Find the golden bone|Encuentra el hueso dorado|金の骨を発見|황금 뼈 발견", "Conclua a aventura|Complete the adventure|Completa la aventura|冒険をクリア|모험 완료", "Dupla imbatível|Unbeatable duo|Dúo invencible|無敵のコンビ|무적의 듀오"],
 'all-stars':["Pixel All Stars Party", 6, "Termine uma partida|Finish a match|Termina una partida|試合を終える|한 판 완료", "Vença três minijogos|Win three minigames|Gana tres minijuegos|ミニゲームで3勝|미니게임 3승", "Vença uma partida|Win a match|Gana una partida|試合に勝つ|경기 승리", "Mestre da festa|Party master|Maestro de la fiesta|パーティーマスター|파티 마스터"],
 ayla:["Ayla’s Adventure", 4, "Conclua uma fase|Finish a level|Completa un nivel|ステージクリア|스테이지 완료", "Supere o primeiro mundo|Clear the first world|Supera el primer mundo|最初のワールドをクリア|첫 월드 완료", "Complete a campanha|Finish the campaign|Completa la campaña|全編クリア|캠페인 완료", "Grande aventureiro|Great adventurer|Gran aventurero|大冒険家|위대한 모험가"],
 'road-striker':["Road Striker", 5, "Termine uma prova|Finish an event|Termina una prueba|イベントを完走|이벤트 완주", "Vença uma prova|Win an event|Gana una prueba|イベントで優勝|이벤트 우승", "Vença o campeonato|Win the championship|Gana el campeonato|選手権で優勝|챔피언십 우승", "Rei das estradas|King of the road|Rey de las carreteras|街道の王者|도로의 왕"],
 'no-mercy':["No Mercy Tonight", -1, "Faça um combo|Perform a combo|Haz un combo|コンボを決める|콤보 성공", "Supere o primeiro chefe|Beat the first boss|Vence al primer jefe|最初のボスを倒す|첫 보스 처치", "Conclua a campanha|Finish the campaign|Completa la campaña|全編クリア|캠페인 완료", "Lenda das ruas|Street legend|Leyenda de las calles|街の伝説|거리의 전설"],
};
Object.values(games).forEach(Object.freeze);
export const catalog=Object.freeze(games);
export const avatars=Object.freeze(['Ayla','Lili','Liora','Archie & Millie','Ginga','Canto','Bruma','Redemoinho','Argila','Asa','Avesso','Estio','Marulho']);
export const ranks=Object.freeze(['bronze','silver','gold','pixel']);
const ids=Object.keys(games);
const fail=code=>{throw Object.assign(new Error(code),{code})};

// Pixel Medals 2.0: raridade editorial, não estatística de jogadores.
export const sdkVersion='2.2.4-all-stars-release';
export const rarities=Object.freeze({common:'Comum',uncommon:'Incomum',rare:'Rara',very_rare:'Muito rara',ultra_rare:'Ultrarrara',legendary:'Lendária'});
const liliMedals=Object.freeze([
  {
    "id": "lili_01",
    "rank": "bronze",
    "name": "Primeiro morango",
    "description": "Colete um morango",
    "rarity": "common"
  },
  {
    "id": "lili_02",
    "rank": "bronze",
    "name": "Primeiros passos",
    "description": "Colete 10 morangos no total",
    "rarity": "common"
  },
  {
    "id": "lili_03",
    "rank": "bronze",
    "name": "Saltitante",
    "description": "Realize 50 saltos válidos",
    "rarity": "common"
  },
  {
    "id": "lili_04",
    "rank": "bronze",
    "name": "Exploradora",
    "description": "Conclua a fase 1",
    "rarity": "common"
  },
  {
    "id": "lili_05",
    "rank": "bronze",
    "name": "Mais morangos",
    "description": "Colete 25 morangos no total",
    "rarity": "common"
  },
  {
    "id": "lili_06",
    "rank": "bronze",
    "name": "Persistente",
    "description": "Conclua 3 fases no total",
    "rarity": "common"
  },
  {
    "id": "lili_07",
    "rank": "bronze",
    "name": "Aventureira",
    "description": "Conclua a fase 2",
    "rarity": "uncommon"
  },
  {
    "id": "lili_08",
    "rank": "bronze",
    "name": "Cestinha cheia",
    "description": "Colete 50 morangos no total",
    "rarity": "uncommon"
  },
  {
    "id": "lili_09",
    "rank": "bronze",
    "name": "Pulo perfeito",
    "description": "Conclua uma fase sem morrer",
    "rarity": "uncommon"
  },
  {
    "id": "lili_10",
    "rank": "bronze",
    "name": "De novo!",
    "description": "Conclua 5 fases no total",
    "rarity": "uncommon"
  },
  {
    "id": "lili_11",
    "rank": "bronze",
    "name": "Colecionadora",
    "description": "Colete 100 morangos no total",
    "rarity": "uncommon"
  },
  {
    "id": "lili_12",
    "rank": "bronze",
    "name": "Passos de princesa",
    "description": "Realize 250 saltos válidos",
    "rarity": "uncommon"
  },
  {
    "id": "lili_13",
    "rank": "silver",
    "name": "Três desafios",
    "description": "Conclua as três fases",
    "rarity": "uncommon"
  },
  {
    "id": "lili_14",
    "rank": "silver",
    "name": "Sem tropeços",
    "description": "Conclua duas fases seguidas sem morrer",
    "rarity": "rare"
  },
  {
    "id": "lili_15",
    "rank": "silver",
    "name": "Doce aventura",
    "description": "Colete 200 morangos no total",
    "rarity": "rare"
  },
  {
    "id": "lili_16",
    "rank": "silver",
    "name": "Maratonista",
    "description": "Conclua 10 fases no total",
    "rarity": "rare"
  },
  {
    "id": "lili_17",
    "rank": "silver",
    "name": "Nas alturas",
    "description": "Realize 500 saltos válidos",
    "rarity": "rare"
  },
  {
    "id": "lili_18",
    "rank": "silver",
    "name": "Cesta dourada",
    "description": "Colete 350 morangos no total",
    "rarity": "rare"
  },
  {
    "id": "lili_19",
    "rank": "silver",
    "name": "Ritmo perfeito",
    "description": "Conclua 3 fases seguidas sem morrer",
    "rarity": "very_rare"
  },
  {
    "id": "lili_20",
    "rank": "silver",
    "name": "Veterana",
    "description": "Conclua 20 fases no total",
    "rarity": "very_rare"
  },
  {
    "id": "lili_21",
    "rank": "gold",
    "name": "Rainha da colheita",
    "description": "Colete 500 morangos no total",
    "rarity": "very_rare"
  },
  {
    "id": "lili_22",
    "rank": "gold",
    "name": "Princesa incansável",
    "description": "Conclua 50 fases no total",
    "rarity": "very_rare"
  },
  {
    "id": "lili_23",
    "rank": "gold",
    "name": "Mestre dos saltos",
    "description": "Realize 1000 saltos válidos",
    "rarity": "ultra_rare"
  },
  {
    "id": "lili_24",
    "rank": "gold",
    "name": "Invencível",
    "description": "Conclua 5 fases seguidas sem morrer",
    "rarity": "ultra_rare"
  },
  {
    "id": "lili_25",
    "rank": "pixel",
    "name": "Rainha dos morangos",
    "description": "Desbloqueie as outras 24 conquistas",
    "rarity": "legendary"
  }
].map(Object.freeze));
const aylaPuzzleMedals=Object.freeze([{"id": "ayla_puzzle_01", "rank": "bronze", "name": "Primeiro encaixe", "description": "Encaixe 1 peças no total.", "rarity": "common", "metric": "pieces", "target": 1}, {"id": "ayla_puzzle_02", "rank": "bronze", "name": "Mãos rápidas", "description": "Encaixe 25 peças no total.", "rarity": "common", "metric": "pieces", "target": 25}, {"id": "ayla_puzzle_03", "rank": "bronze", "name": "Construtora", "description": "Encaixe 100 peças no total.", "rarity": "common", "metric": "pieces", "target": 100}, {"id": "ayla_puzzle_04", "rank": "bronze", "name": "Ritmo de aventura", "description": "Encaixe 250 peças no total.", "rarity": "common", "metric": "pieces", "target": 250}, {"id": "ayla_puzzle_05", "rank": "bronze", "name": "Brilho inicial", "description": "Elimine 5 cristais no total.", "rarity": "common", "metric": "cleared", "target": 5}, {"id": "ayla_puzzle_06", "rank": "bronze", "name": "Cristais ao vento", "description": "Elimine 50 cristais no total.", "rarity": "common", "metric": "cleared", "target": 50}, {"id": "ayla_puzzle_07", "rank": "bronze", "name": "Colecionadora de luz", "description": "Elimine 150 cristais no total.", "rarity": "common", "metric": "cleared", "target": 150}, {"id": "ayla_puzzle_08", "rank": "bronze", "name": "Chuva de cristais", "description": "Elimine 500 cristais no total.", "rarity": "common", "metric": "cleared", "target": 500}, {"id": "ayla_puzzle_09", "rank": "bronze", "name": "Linha perfeita", "description": "Complete 1 linhas no total.", "rarity": "uncommon", "metric": "rows", "target": 1}, {"id": "ayla_puzzle_10", "rank": "bronze", "name": "Horizonte colorido", "description": "Complete 5 linhas no total.", "rarity": "uncommon", "metric": "rows", "target": 5}, {"id": "ayla_puzzle_11", "rank": "bronze", "name": "Fileiras de luz", "description": "Complete 20 linhas no total.", "rarity": "uncommon", "metric": "rows", "target": 20}, {"id": "ayla_puzzle_12", "rank": "bronze", "name": "Primeira luz", "description": "Resgate 1 vaga-lumes no total.", "rarity": "common", "metric": "rescues", "target": 1}, {"id": "ayla_puzzle_13", "rank": "bronze", "name": "Amiga dos vaga-lumes", "description": "Resgate 5 vaga-lumes no total.", "rarity": "common", "metric": "rescues", "target": 5}, {"id": "ayla_puzzle_14", "rank": "bronze", "name": "Guardiã do jardim", "description": "Resgate 20 vaga-lumes no total.", "rarity": "common", "metric": "rescues", "target": 20}, {"id": "ayla_puzzle_15", "rank": "bronze", "name": "Brisa suave", "description": "Use o vento com sucesso 1 vezes.", "rarity": "uncommon", "metric": "winds", "target": 1}, {"id": "ayla_puzzle_16", "rank": "bronze", "name": "Dona do vento", "description": "Use o vento com sucesso 5 vezes.", "rarity": "uncommon", "metric": "winds", "target": 5}, {"id": "ayla_puzzle_17", "rank": "bronze", "name": "Sopro mágico", "description": "Use o vento com sucesso 15 vezes.", "rarity": "uncommon", "metric": "winds", "target": 15}, {"id": "ayla_puzzle_18", "rank": "bronze", "name": "Rodopio", "description": "Gire peças com sucesso 10 vezes.", "rarity": "common", "metric": "turns", "target": 10}, {"id": "ayla_puzzle_19", "rank": "bronze", "name": "Dança dos cristais", "description": "Gire peças com sucesso 100 vezes.", "rarity": "common", "metric": "turns", "target": 100}, {"id": "ayla_puzzle_20", "rank": "bronze", "name": "Queda veloz", "description": "Use a queda instantânea 10 vezes.", "rarity": "uncommon", "metric": "drops", "target": 10}, {"id": "ayla_puzzle_21", "rank": "bronze", "name": "Mira certeira", "description": "Use a queda instantânea 50 vezes.", "rarity": "uncommon", "metric": "drops", "target": 50}, {"id": "ayla_puzzle_22", "rank": "bronze", "name": "Pontos de partida", "description": "Faça 1000 pontos em uma partida.", "rarity": "uncommon", "metric": "bestScore", "target": 1000}, {"id": "ayla_puzzle_23", "rank": "bronze", "name": "Ayla em ação", "description": "Faça 5000 pontos em uma partida.", "rarity": "uncommon", "metric": "bestScore", "target": 5000}, {"id": "ayla_puzzle_24", "rank": "bronze", "name": "Efeito dominó", "description": "Alcance uma reação em cadeia de 2 etapas.", "rarity": "uncommon", "metric": "bestChain", "target": 2}, {"id": "ayla_puzzle_25", "rank": "silver", "name": "Estrela crescente", "description": "Faça 10000 pontos em uma partida.", "rarity": "rare", "metric": "bestScore", "target": 10000}, {"id": "ayla_puzzle_26", "rank": "silver", "name": "Chuva de estrelas", "description": "Faça 25000 pontos em uma partida.", "rarity": "rare", "metric": "bestScore", "target": 25000}, {"id": "ayla_puzzle_27", "rank": "silver", "name": "Mestre dos pontos", "description": "Faça 50000 pontos em uma partida.", "rarity": "rare", "metric": "bestScore", "target": 50000}, {"id": "ayla_puzzle_28", "rank": "silver", "name": "Tempestade de joias", "description": "Elimine 1500 cristais no total.", "rarity": "rare", "metric": "cleared", "target": 1500}, {"id": "ayla_puzzle_29", "rank": "silver", "name": "Cristais sem fim", "description": "Elimine 5000 cristais no total.", "rarity": "rare", "metric": "cleared", "target": 5000}, {"id": "ayla_puzzle_30", "rank": "silver", "name": "Luzes do reino", "description": "Resgate 60 vaga-lumes no total.", "rarity": "rare", "metric": "rescues", "target": 60}, {"id": "ayla_puzzle_31", "rank": "silver", "name": "Enxame encantado", "description": "Resgate 120 vaga-lumes no total.", "rarity": "rare", "metric": "rescues", "target": 120}, {"id": "ayla_puzzle_32", "rank": "silver", "name": "Céu iluminado", "description": "Resgate 250 vaga-lumes no total.", "rarity": "rare", "metric": "rescues", "target": 250}, {"id": "ayla_puzzle_33", "rank": "silver", "name": "Além das nuvens", "description": "Alcance o nível 5 em uma partida.", "rarity": "rare", "metric": "bestLevel", "target": 5}, {"id": "ayla_puzzle_34", "rank": "silver", "name": "Viajante do infinito", "description": "Alcance o nível 10 em uma partida.", "rarity": "rare", "metric": "bestLevel", "target": 10}, {"id": "ayla_puzzle_35", "rank": "silver", "name": "Escalada celeste", "description": "Alcance o nível 20 em uma partida.", "rarity": "rare", "metric": "bestLevel", "target": 20}, {"id": "ayla_puzzle_36", "rank": "silver", "name": "Combo brilhante", "description": "Alcance uma reação em cadeia de 3 etapas.", "rarity": "very_rare", "metric": "bestChain", "target": 3}, {"id": "ayla_puzzle_37", "rank": "silver", "name": "Cascata mágica", "description": "Alcance uma reação em cadeia de 4 etapas.", "rarity": "very_rare", "metric": "bestChain", "target": 4}, {"id": "ayla_puzzle_38", "rank": "silver", "name": "Volta ao mundo", "description": "Complete 5 ciclos de 12 resgates no total.", "rarity": "rare", "metric": "cycles", "target": 5}, {"id": "ayla_puzzle_39", "rank": "silver", "name": "Exploradora incansável", "description": "Complete 15 ciclos de 12 resgates no total.", "rarity": "rare", "metric": "cycles", "target": 15}, {"id": "ayla_puzzle_40", "rank": "silver", "name": "Ventania lendária", "description": "Use o vento com sucesso 50 vezes.", "rarity": "rare", "metric": "winds", "target": 50}, {"id": "ayla_puzzle_41", "rank": "silver", "name": "Arquiteta das linhas", "description": "Complete 100 linhas no total.", "rarity": "very_rare", "metric": "rows", "target": 100}, {"id": "ayla_puzzle_42", "rank": "gold", "name": "Constelação de pontos", "description": "Faça 100000 pontos em uma partida.", "rarity": "ultra_rare", "metric": "bestScore", "target": 100000}, {"id": "ayla_puzzle_43", "rank": "gold", "name": "Pontuação impossível", "description": "Faça 250000 pontos em uma partida.", "rarity": "ultra_rare", "metric": "bestScore", "target": 250000}, {"id": "ayla_puzzle_44", "rank": "gold", "name": "Salvadora das estrelas", "description": "Resgate 1000 vaga-lumes no total.", "rarity": "ultra_rare", "metric": "rescues", "target": 1000}, {"id": "ayla_puzzle_45", "rank": "gold", "name": "Rainha dos cristais", "description": "Elimine 20000 cristais no total.", "rarity": "ultra_rare", "metric": "cleared", "target": 20000}, {"id": "ayla_puzzle_46", "rank": "gold", "name": "Além do horizonte", "description": "Alcance o nível 40 em uma partida.", "rarity": "ultra_rare", "metric": "bestLevel", "target": 40}, {"id": "ayla_puzzle_47", "rank": "gold", "name": "Eternas aventuras", "description": "Complete 50 ciclos de 12 resgates no total.", "rarity": "ultra_rare", "metric": "cycles", "target": 50}, {"id": "ayla_puzzle_48", "rank": "gold", "name": "Mil e uma peças", "description": "Encaixe 1000 peças no total.", "rarity": "very_rare", "metric": "pieces", "target": 1000}, {"id": "ayla_puzzle_49", "rank": "gold", "name": "Sinfonia de cristais", "description": "Alcance uma reação em cadeia de 5 etapas.", "rarity": "ultra_rare", "metric": "bestChain", "target": 5}, {"id": "ayla_puzzle_50", "rank": "pixel", "name": "Estrela do infinito", "description": "Conquiste as outras 49 medalhas.", "rarity": "legendary", "metric": "complete", "target": 49}].map(Object.freeze));
const hyperMedals=Object.freeze([{"id":"hyper_drive_01","rank":"bronze","name":"Licença estelar","description":"Conclua 5 corridas.","rarity":"uncommon","category":"Campanha","metric":"races","target":5},{"id":"hyper_drive_02","rank":"bronze","name":"Ritmo orbital","description":"Conclua 15 corridas.","rarity":"uncommon","category":"Campanha","metric":"races","target":15},{"id":"hyper_drive_03","rank":"bronze","name":"Caçador de pódios","description":"Conquiste pódio em 5 etapas diferentes.","rarity":"uncommon","category":"Campanha","metric":"podiums","target":5},{"id":"hyper_drive_04","rank":"bronze","name":"Primeiro esquadrão","description":"Vença 3 etapas diferentes.","rarity":"uncommon","category":"Campanha","metric":"wins","target":3},{"id":"hyper_drive_05","rank":"bronze","name":"Terra conquistada","description":"Obtenha pódio nas 8 etapas da Terra.","rarity":"uncommon","category":"Campanha","metric":"earth","target":8},{"id":"hyper_drive_06","rank":"bronze","name":"Hangar em serviço","description":"Conclua 3 corridas com cada uma das 5 naves.","rarity":"uncommon","category":"Naves","metric":"minShipRaces","target":3},{"id":"hyper_drive_07","rank":"bronze","name":"Piloto de combate","description":"Destrua 25 rivais em corridas concluídas.","rarity":"uncommon","category":"Combate","metric":"frags","target":25},{"id":"hyper_drive_08","rank":"bronze","name":"Patrulha espacial","description":"Destrua 20 drones em corridas concluídas.","rarity":"uncommon","category":"Combate","metric":"drones","target":20},{"id":"hyper_drive_09","rank":"bronze","name":"Rota desobstruída","description":"Destrua 20 obstáculos especiais em corridas concluídas.","rarity":"uncommon","category":"Combate","metric":"hazards","target":20},{"id":"hyper_drive_10","rank":"bronze","name":"Anéis de energia","description":"Atravesse 50 portais de turbo válidos em corridas concluídas.","rarity":"uncommon","category":"Turbo","metric":"gates","target":50},{"id":"hyper_drive_11","rank":"bronze","name":"Reserva de emergência","description":"Colete 30 células de energia em corridas concluídas.","rarity":"uncommon","category":"Turbo","metric":"cells","target":30},{"id":"hyper_drive_12","rank":"bronze","name":"Motor em brasa","description":"Alcance 415 km/h e termine a corrida.","rarity":"uncommon","category":"Turbo","metric":"speed","target":415},{"id":"hyper_drive_13","rank":"bronze","name":"Sem perdas","description":"Conclua 5 corridas no pódio sem perder a nave.","rarity":"uncommon","category":"Precisão","metric":"safePodiums","target":5},{"id":"hyper_drive_14","rank":"bronze","name":"Trajetória limpa","description":"Conclua 3 corridas no pódio sem colisões nem danos.","rarity":"uncommon","category":"Precisão","metric":"cleanPodiums","target":3},{"id":"hyper_drive_15","rank":"bronze","name":"Controle térmico","description":"Conquiste 3 pódios sem esgotar o turbo.","rarity":"uncommon","category":"Turbo","metric":"coolPodiums","target":3},{"id":"hyper_drive_16","rank":"bronze","name":"Fim de reserva","description":"Conquiste 3 pódios terminando com até 15% de turbo.","rarity":"uncommon","category":"Turbo","metric":"lowPodiums","target":3},{"id":"hyper_drive_17","rank":"bronze","name":"Caminho livre","description":"Supere 100 ondas de obstáculos sem falhar, em corridas concluídas.","rarity":"uncommon","category":"Precisão","metric":"dodges","target":100},{"id":"hyper_drive_18","rank":"bronze","name":"Estrela do difícil","description":"Conquiste pódio em 5 etapas diferentes no Difícil ou Mestre.","rarity":"uncommon","category":"Dificuldade","metric":"hardPodiums","target":5},{"id":"hyper_drive_19","rank":"silver","name":"Anéis de Saturno","description":"Conquiste pódio nas 8 etapas de Saturno.","rarity":"rare","category":"Campanha","metric":"saturn","target":8},{"id":"hyper_drive_20","rank":"silver","name":"Expedição de Jade","description":"Conquiste pódio em 24 etapas diferentes.","rarity":"rare","category":"Campanha","metric":"podiums","target":24},{"id":"hyper_drive_21","rank":"silver","name":"Frota vitoriosa","description":"Vença pelo menos 3 corridas com cada uma das 5 naves.","rarity":"rare","category":"Naves","metric":"minShipWins","target":3},{"id":"hyper_drive_22","rank":"silver","name":"Esquadrão de elite","description":"Destrua 125 rivais em corridas concluídas.","rarity":"rare","category":"Combate","metric":"frags","target":125},{"id":"hyper_drive_23","rank":"silver","name":"Sentinela orbital","description":"Destrua 100 drones em corridas concluídas.","rarity":"rare","category":"Combate","metric":"drones","target":100},{"id":"hyper_drive_24","rank":"silver","name":"Quebra-satélites","description":"Destrua 100 obstáculos especiais em corridas concluídas.","rarity":"rare","category":"Combate","metric":"hazards","target":100},{"id":"hyper_drive_25","rank":"silver","name":"Fluxo constante","description":"Atravesse 300 portais válidos em corridas concluídas.","rarity":"rare","category":"Turbo","metric":"gates","target":300},{"id":"hyper_drive_26","rank":"silver","name":"Mestre da reserva","description":"Colete 150 células em corridas concluídas.","rarity":"rare","category":"Turbo","metric":"cells","target":150},{"id":"hyper_drive_27","rank":"silver","name":"Sequência perfeita","description":"Vença 3 corridas consecutivas sem colisões nem danos. Abandonos quebram a sequência.","rarity":"very_rare","category":"Precisão","metric":"bestCleanStreak","target":3},{"id":"hyper_drive_28","rank":"silver","name":"Velocidade de eclipse","description":"Alcance 435 km/h e termine a corrida.","rarity":"very_rare","category":"Turbo","metric":"speed","target":435},{"id":"hyper_drive_29","rank":"silver","name":"Além de Marte","description":"Conquiste pódio em 40 etapas diferentes.","rarity":"very_rare","category":"Campanha","metric":"podiums","target":40},{"id":"hyper_drive_30","rank":"silver","name":"Piloto Mestre","description":"Conquiste pódio em 12 etapas diferentes no Mestre 16-bit.","rarity":"very_rare","category":"Dificuldade","metric":"masterPodiums","target":12},{"id":"hyper_drive_31","rank":"gold","name":"Domínio galáctico","description":"Conquiste pódio nas 64 etapas.","rarity":"ultra_rare","category":"Campanha","metric":"podiums","target":64},{"id":"hyper_drive_32","rank":"gold","name":"Rei das estrelas","description":"Vença 40 etapas diferentes.","rarity":"ultra_rare","category":"Campanha","metric":"wins","target":40},{"id":"hyper_drive_33","rank":"gold","name":"Ases do universo","description":"Destrua 500 rivais em corridas concluídas.","rarity":"ultra_rare","category":"Combate","metric":"frags","target":500},{"id":"hyper_drive_34","rank":"gold","name":"Órbita imaculada","description":"Vença 15 etapas diferentes sem colisões nem danos.","rarity":"ultra_rare","category":"Precisão","metric":"cleanWins","target":15},{"id":"hyper_drive_35","rank":"gold","name":"Lenda 16-bit","description":"Vença 24 etapas diferentes no Mestre 16-bit.","rarity":"ultra_rare","category":"Dificuldade","metric":"masterWins","target":24},{"id":"hyper_drive_36","rank":"gold","name":"Maratona infinita","description":"Conclua 150 corridas.","rarity":"ultra_rare","category":"Campanha","metric":"races","target":150},{"id":"hyper_drive_37","rank":"pixel","name":"Hyper Drive absoluto","description":"Desbloqueie as outras 36 conquistas.","rarity":"legendary","category":"Pixel","metric":"all","target":36}].map(Object.freeze));
const yarnMedals=Object.freeze([{"id":"yarn_quest_01","rank":"bronze","name":"Primeiros pontos","description":"Conclua 3 fases.","rarity":"uncommon","category":"Campanha","metric":"clears","target":3},{"id":"yarn_quest_02","rank":"bronze","name":"Cesta de novelos","description":"Colete 50 novelos em fases concluídas.","rarity":"uncommon","category":"Coleta","metric":"yarn","target":50},{"id":"yarn_quest_03","rank":"bronze","name":"Patinhas valentes","description":"Derrote 25 inimigos em fases concluídas.","rarity":"uncommon","category":"Combate","metric":"kills","target":25},{"id":"yarn_quest_04","rank":"bronze","name":"Archi em ação","description":"Conclua 3 fases solo com Archi.","rarity":"uncommon","category":"Personagens","metric":"archie","target":3},{"id":"yarn_quest_05","rank":"bronze","name":"Mille em ação","description":"Conclua 3 fases solo com Mille.","rarity":"uncommon","category":"Personagens","metric":"millie","target":3},{"id":"yarn_quest_06","rank":"bronze","name":"Dupla de costura","description":"Conclua 3 fases cooperativas.","rarity":"uncommon","category":"Cooperativo","metric":"duo","target":3},{"id":"yarn_quest_07","rank":"bronze","name":"Sem arranhões","description":"Conclua 2 fases sem sofrer dano nem perder coração.","rarity":"uncommon","category":"Precisão","metric":"clean","target":2},{"id":"yarn_quest_08","rank":"bronze","name":"Salto encadeado","description":"Consiga uma sequência de 3 pisadas em uma fase concluída.","rarity":"uncommon","category":"Combate","metric":"combo","target":3},{"id":"yarn_quest_09","rank":"bronze","name":"Oficina veloz","description":"Conclua uma fase em até 75 segundos.","rarity":"uncommon","category":"Tempo","metric":"fast","target":1},{"id":"yarn_quest_10","rank":"bronze","name":"Meio caminho","description":"Conclua a fase 5 ou superior.","rarity":"uncommon","category":"Campanha","metric":"stage","target":5},{"id":"yarn_quest_11","rank":"bronze","name":"Cores da oficina","description":"Derrote 10 tipos diferentes de inimigo em fases concluídas.","rarity":"uncommon","category":"Combate","metric":"species","target":10},{"id":"yarn_quest_12","rank":"bronze","name":"Placar de tecido","description":"Termine uma fase com pelo menos 10000 pontos.","rarity":"uncommon","category":"Pontuação","metric":"score","target":10000},{"id":"yarn_quest_13","rank":"silver","name":"Colecionador de lã","description":"Colete 250 novelos em fases concluídas.","rarity":"rare","category":"Coleta","metric":"yarn","target":250},{"id":"yarn_quest_14","rank":"silver","name":"Caçador de retalhos","description":"Derrote 100 inimigos em fases concluídas.","rarity":"rare","category":"Combate","metric":"kills","target":100},{"id":"yarn_quest_15","rank":"silver","name":"Archi herói","description":"Conclua a fase 10 solo com Archi.","rarity":"rare","category":"Campanha","metric":"archieWin","target":1},{"id":"yarn_quest_16","rank":"silver","name":"Mille heroína","description":"Conclua a fase 10 solo com Mille.","rarity":"rare","category":"Campanha","metric":"millieWin","target":1},{"id":"yarn_quest_17","rank":"silver","name":"Amizade de pano","description":"Conclua a fase 10 no cooperativo.","rarity":"rare","category":"Cooperativo","metric":"duoWin","target":1},{"id":"yarn_quest_18","rank":"silver","name":"Passos precisos","description":"Conclua 8 fases sem sofrer dano nem perder coração.","rarity":"rare","category":"Precisão","metric":"clean","target":8},{"id":"yarn_quest_19","rank":"silver","name":"Catálogo de criaturas","description":"Derrote 30 tipos diferentes de inimigo em fases concluídas.","rarity":"rare","category":"Combate","metric":"species","target":30},{"id":"yarn_quest_20","rank":"silver","name":"Depois dos créditos","description":"Conclua a fase 15 ou superior no modo infinito.","rarity":"rare","category":"Campanha","metric":"stage","target":15},{"id":"yarn_quest_21","rank":"gold","name":"Montanha de novelos","description":"Colete 1000 novelos em fases concluídas.","rarity":"ultra_rare","category":"Coleta","metric":"yarn","target":1000},{"id":"yarn_quest_22","rank":"gold","name":"Guardião da oficina","description":"Derrote 400 inimigos em fases concluídas.","rarity":"ultra_rare","category":"Combate","metric":"kills","target":400},{"id":"yarn_quest_23","rank":"gold","name":"Mestre da costura","description":"Conclua 50 fases.","rarity":"ultra_rare","category":"Campanha","metric":"clears","target":50},{"id":"yarn_quest_24","rank":"gold","name":"Lenda sem fim","description":"Conclua a fase 25 ou superior.","rarity":"ultra_rare","category":"Campanha","metric":"stage","target":25},{"id":"yarn_quest_25","rank":"pixel","name":"Fio lendário","description":"Desbloqueie as outras 24 conquistas.","rarity":"legendary","category":"Pixel","metric":"all","target":24}].map(Object.freeze));
const partyMedals=Object.freeze([{"id":"all_stars_01","rank":"bronze","name":"Primeiro festival","description":"Conclua 1 partida de tabuleiro.","rarity":"uncommon","category":"Tabuleiro","metric":"matches","target":1},{"id":"all_stars_02","rank":"bronze","name":"Festa em andamento","description":"Conclua 3 partidas de tabuleiro.","rarity":"uncommon","category":"Tabuleiro","metric":"matches","target":3},{"id":"all_stars_03","rank":"bronze","name":"Primeira coroa","description":"Vença 1 partida de tabuleiro.","rarity":"uncommon","category":"Tabuleiro","metric":"wins","target":1},{"id":"all_stars_04","rank":"bronze","name":"Hora do minigame","description":"Conclua 5 minigames jogáveis.","rarity":"uncommon","category":"Minigames","metric":"miniPlayed","target":5},{"id":"all_stars_05","rank":"bronze","name":"Cinco vitórias","description":"Vença 5 minigames.","rarity":"uncommon","category":"Minigames","metric":"miniWins","target":5},{"id":"all_stars_06","rank":"bronze","name":"Explorador de desafios","description":"Conclua 5 minigames diferentes.","rarity":"uncommon","category":"Minigames","metric":"distinctMini","target":5},{"id":"all_stars_07","rank":"bronze","name":"Roteiro de festa","description":"Conclua partidas em 3 mapas diferentes.","rarity":"uncommon","category":"Mapas","metric":"maps","target":3},{"id":"all_stars_08","rank":"bronze","name":"Elenco em ação","description":"Conclua partidas com 3 personagens diferentes.","rarity":"uncommon","category":"Personagens","metric":"chars","target":3},{"id":"all_stars_09","rank":"bronze","name":"Cofrinho de ouro","description":"Ganhe 100 moedas em partidas concluídas.","rarity":"uncommon","category":"Coleção","metric":"coins","target":100},{"id":"all_stars_10","rank":"bronze","name":"Bolsa de surpresas","description":"Use 10 itens em partidas concluídas.","rarity":"uncommon","category":"Coleção","metric":"items","target":10},{"id":"all_stars_11","rank":"bronze","name":"Céu estrelado","description":"Some 10 Pixel Stars em partidas concluídas.","rarity":"uncommon","category":"Coleção","metric":"stars","target":10},{"id":"all_stars_12","rank":"bronze","name":"Aquecimento","description":"Conclua 5 minigames no modo livre.","rarity":"uncommon","category":"Minigames","metric":"practice","target":5},{"id":"all_stars_13","rank":"bronze","name":"Festa em companhia","description":"Conclua uma partida com 2 ou mais jogadores humanos.","rarity":"uncommon","category":"Tabuleiro","metric":"multi","target":1},{"id":"all_stars_14","rank":"bronze","name":"Caçador de estrelas","description":"Vença o minigame Chuva de Estrelas.","rarity":"uncommon","category":"Minigames","metric":"miniWin0","target":1},{"id":"all_stars_15","rank":"bronze","name":"Sobrevivente cósmico","description":"Vença o minigame Fuja dos Meteoros.","rarity":"uncommon","category":"Minigames","metric":"miniWin1","target":1},{"id":"all_stars_16","rank":"bronze","name":"Rei da pista","description":"Vença o minigame Corrida Maluca.","rarity":"uncommon","category":"Minigames","metric":"miniWin2","target":1},{"id":"all_stars_17","rank":"bronze","name":"Pescador de pixels","description":"Vença o minigame Pescaria Pixel.","rarity":"uncommon","category":"Minigames","metric":"miniWin3","target":1},{"id":"all_stars_18","rank":"bronze","name":"Artista da festa","description":"Vença o minigame Guerra de Tinta.","rarity":"uncommon","category":"Minigames","metric":"miniWin4","target":1},{"id":"all_stars_19","rank":"bronze","name":"Estouro colorido","description":"Vença o minigame Festival de Balões.","rarity":"uncommon","category":"Minigames","metric":"miniWin5","target":1},{"id":"all_stars_20","rank":"bronze","name":"Entrega perfeita","description":"Vença o minigame Entrega Expressa.","rarity":"uncommon","category":"Minigames","metric":"miniWin6","target":1},{"id":"all_stars_21","rank":"bronze","name":"Patins de ouro","description":"Vença o minigame Patinação Maluca.","rarity":"uncommon","category":"Minigames","metric":"miniWin7","target":1},{"id":"all_stars_22","rank":"bronze","name":"Dono da arena","description":"Vença o minigame Rei da Plataforma.","rarity":"uncommon","category":"Minigames","metric":"miniWin8","target":1},{"id":"all_stars_23","rank":"bronze","name":"Salto campeão","description":"Vença o minigame Pula-Pula.","rarity":"uncommon","category":"Minigames","metric":"miniWin9","target":1},{"id":"all_stars_24","rank":"bronze","name":"Chef do festival","description":"Vença o minigame Cozinha Caótica.","rarity":"uncommon","category":"Minigames","metric":"miniWin10","target":1},{"id":"all_stars_25","rank":"bronze","name":"Jardineiro de elite","description":"Vença o minigame Jardim Encantado.","rarity":"uncommon","category":"Minigames","metric":"miniWin11","target":1},{"id":"all_stars_26","rank":"bronze","name":"Guardião das chamas","description":"Vença o minigame Labirinto das Chamas.","rarity":"uncommon","category":"Minigames","metric":"miniWin12","target":1},{"id":"all_stars_27","rank":"bronze","name":"Cesta campeã","description":"Vença o minigame Cesta de Frutas.","rarity":"uncommon","category":"Minigames","metric":"miniWin13","target":1},{"id":"all_stars_28","rank":"bronze","name":"Tesouro encontrado","description":"Vença o minigame Caça ao Tesouro.","rarity":"uncommon","category":"Minigames","metric":"miniWin14","target":1},{"id":"all_stars_29","rank":"silver","name":"Festival veterano","description":"Conclua 10 partidas de tabuleiro.","rarity":"rare","category":"Tabuleiro","metric":"matches","target":10},{"id":"all_stars_30","rank":"silver","name":"Cinco coroas","description":"Vença 5 partidas de tabuleiro.","rarity":"rare","category":"Tabuleiro","metric":"wins","target":5},{"id":"all_stars_31","rank":"silver","name":"Maratona de desafios","description":"Conclua 50 minigames.","rarity":"rare","category":"Minigames","metric":"miniPlayed","target":50},{"id":"all_stars_32","rank":"silver","name":"Colecionador de vitórias","description":"Vença 25 minigames.","rarity":"rare","category":"Minigames","metric":"miniWins","target":25},{"id":"all_stars_33","rank":"silver","name":"Passaporte dos minigames","description":"Conclua os 15 minigames diferentes.","rarity":"rare","category":"Minigames","metric":"distinctMini","target":15},{"id":"all_stars_34","rank":"silver","name":"Campeão versátil","description":"Vença os 15 minigames diferentes.","rarity":"rare","category":"Minigames","metric":"distinctWins","target":15},{"id":"all_stars_35","rank":"silver","name":"Volta ao universo Pixel","description":"Conclua partidas nos 9 mapas.","rarity":"rare","category":"Mapas","metric":"maps","target":9},{"id":"all_stars_36","rank":"silver","name":"Metade do elenco","description":"Conclua partidas com 12 personagens diferentes.","rarity":"rare","category":"Personagens","metric":"chars","target":12},{"id":"all_stars_37","rank":"silver","name":"Tesouraria Pixel","description":"Ganhe 1.000 moedas em partidas concluídas.","rarity":"rare","category":"Coleção","metric":"coins","target":1000},{"id":"all_stars_38","rank":"silver","name":"Estrategista","description":"Use 50 itens em partidas concluídas.","rarity":"rare","category":"Coleção","metric":"items","target":50},{"id":"all_stars_39","rank":"silver","name":"Constelação","description":"Some 60 Pixel Stars em partidas concluídas.","rarity":"rare","category":"Coleção","metric":"stars","target":60},{"id":"all_stars_40","rank":"silver","name":"Contra os melhores","description":"Vença 3 partidas solo contra CPUs no difícil.","rarity":"rare","category":"Tabuleiro","metric":"hardWins","target":3},{"id":"all_stars_41","rank":"silver","name":"Dez rodadas de glória","description":"Vença uma partida de 10 rodadas ou mais.","rarity":"rare","category":"Tabuleiro","metric":"win10","target":1},{"id":"all_stars_42","rank":"silver","name":"Resistência de campeão","description":"Vença uma partida de 15 rodadas ou mais.","rarity":"rare","category":"Tabuleiro","metric":"win15","target":1},{"id":"all_stars_43","rank":"silver","name":"Até o último dado","description":"Conclua uma partida de 20 rodadas.","rarity":"rare","category":"Tabuleiro","metric":"longMatch","target":1},{"id":"all_stars_44","rank":"silver","name":"Herói solitário","description":"Vença 5 partidas solo.","rarity":"rare","category":"Tabuleiro","metric":"soloWins","target":5},{"id":"all_stars_45","rank":"silver","name":"Rei da reunião","description":"Vença 3 partidas com 2 ou mais jogadores humanos.","rarity":"rare","category":"Tabuleiro","metric":"multiWins","target":3},{"id":"all_stars_46","rank":"silver","name":"Treino de mestre","description":"Conclua 30 minigames no modo livre.","rarity":"rare","category":"Minigames","metric":"practice","target":30},{"id":"all_stars_47","rank":"silver","name":"Trinca vencedora","description":"Vença 3 minigames consecutivos.","rarity":"rare","category":"Minigames","metric":"streak","target":3},{"id":"all_stars_48","rank":"silver","name":"Cinco territórios","description":"Vença partidas em 5 mapas diferentes.","rarity":"rare","category":"Mapas","metric":"mapsWon","target":5},{"id":"all_stars_49","rank":"gold","name":"Festival infinito","description":"Conclua 30 partidas de tabuleiro.","rarity":"ultra_rare","category":"Tabuleiro","metric":"matches","target":30},{"id":"all_stars_50","rank":"gold","name":"Imperador da festa","description":"Vença 15 partidas de tabuleiro.","rarity":"ultra_rare","category":"Tabuleiro","metric":"wins","target":15},{"id":"all_stars_51","rank":"gold","name":"Centenário dos minigames","description":"Vença 100 minigames.","rarity":"ultra_rare","category":"Minigames","metric":"miniWins","target":100},{"id":"all_stars_52","rank":"gold","name":"Domínio dos nove mundos","description":"Vença partidas nos 9 mapas.","rarity":"ultra_rare","category":"Mapas","metric":"mapsWon","target":9},{"id":"all_stars_53","rank":"gold","name":"Todos os astros","description":"Conclua partidas com os 24 personagens.","rarity":"ultra_rare","category":"Personagens","metric":"chars","target":24},{"id":"all_stars_54","rank":"gold","name":"Lenda do difícil","description":"Vença 10 partidas solo contra CPUs no difícil.","rarity":"ultra_rare","category":"Tabuleiro","metric":"hardWins","target":10},{"id":"all_stars_55","rank":"gold","name":"Grande final","description":"Vença uma partida solo de 20 rodadas contra CPUs no difícil.","rarity":"ultra_rare","category":"Tabuleiro","metric":"hard20","target":1},{"id":"all_stars_56","rank":"gold","name":"Fortuna estelar","description":"Ganhe 5.000 moedas em partidas concluídas.","rarity":"ultra_rare","category":"Coleção","metric":"coins","target":5000},{"id":"all_stars_57","rank":"pixel","name":"Pixel All Star absoluto","description":"Desbloqueie as outras 56 conquistas.","rarity":"legendary","category":"Pixel","metric":"all","target":56}].map(Object.freeze));
const isV2=g=>g==='lili'||g==='ayla-puzzle'||g==='hyper-drive'||g==='yarn-quest'||g==='all-stars';
export const achievementCatalog=Object.freeze(Object.fromEntries(Object.keys(games).map(g=>[g,g==='lili'?liliMedals:g==='ayla-puzzle'?aylaPuzzleMedals:g==='hyper-drive'?hyperMedals:g==='yarn-quest'?yarnMedals:g==='all-stars'?partyMedals:Object.freeze(ranks.map((rank,i)=>Object.freeze({id:rank,rank,name:games[g][i+2].split('|')[0],description:games[g][i+2].split('|')[0],rarity:['common','rare','very_rare','legendary'][i]})))])));
export function getAchievements(game){return Object.hasOwn(achievementCatalog,game)?achievementCatalog[game]:fail('pixel/game')}
export function resolveAchievements(game,flags={}){
 const medals=getAchievements(game);
 const earned=medals.filter(m=>m.rank!=='pixel'&&flags[m.id]===true);
 const complete=earned.length===medals.length-1;
 return medals.map(m=>({...m,unlocked:m.rank==='pixel'?complete:flags[m.id]===true}));
}

// Pure planner: usable in automated tests, no network required.
export function planUnlocks(game,flags,requested){
 const medals=getAchievements(game), next={...flags}, added=[];
 for(const id of new Set(requested)){
  if(!medals.some(m=>m.id===id&&m.rank!=='pixel'))fail('pixel/achievement');
  if(next[id]!==true){next[id]=true;added.push(id)}
 }
 const pixel=medals.find(m=>m.rank==='pixel');
 if(medals.filter(m=>m.rank!=='pixel').every(m=>next[m.id]===true)&&next[pixel.id]!==true){next[pixel.id]=true;added.push(pixel.id)}
 return {next,added};
}
export function summarizeAchievements(game,flags={}){
 const medals=resolveAchievements(game,flags), earned=medals.filter(m=>m.unlocked).map(m=>m.id);
 return {game,earned,medals,total:medals.length,percent:Math.floor(earned.length*100/medals.length),counts:Object.fromEntries(ranks.map(r=>[r,medals.filter(m=>m.rank===r&&m.unlocked).length]))};
}

let boot;
export function createPixelID(){
 return boot??=init().catch(e=>{boot=null;throw e})
}
async function init(){
 const root='https://www.gstatic.com/firebasejs/13.5.0/';
 const [app,A]=await Promise.all(['app','auth'].map(m=>import(root+'firebase-'+m+'.js')));
 const demo=['localhost','127.0.0.1'].includes(location.hostname)&&new URLSearchParams(location.search).get('emulator')==='1';
 const client=app.initializeApp(demo?{apiKey:'demo-key',projectId:'demo-pixel-id',appId:'1:123:web:demo',authDomain:'localhost'}:CONFIG,demo?'pixel-test':'pixel-id');
 const auth=A.getAuth(client);
 if(demo)A.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});
 auth.languageCode='pt-BR';
 let F,db,loading;
 async function connectDatabase(){
  if(db)return;
  loading??=import(root+'firebase-firestore.js').then(mod=>{
   F=mod;
   const store=F.getFirestore(client);
   if(demo)F.connectFirestoreEmulator(store,'127.0.0.1',8088);
   db=store;
  }).catch(e=>{loading=null;throw e});
  return loading
 }
 async function refresh(){
  const u=user();
  await A.reload(u);
  if(!u.emailVerified)return false;
  await u.getIdToken(true);
  const token=await u.getIdTokenResult();
  if(auth.currentUser?.uid!==u.uid)fail('auth/user-mismatch');
  if(token.claims.email_verified!==true)fail('pixel/verify');
  return true
 }
 await auth.authStateReady();
 const user=()=>auth.currentUser||fail('auth/required');
 const verified=()=>user().emailVerified?user():fail('pixel/verify');
 const doc=(uid,...path)=>F.doc(db,'players',uid,...path);
 const check=g=>{if(!ids.includes(g))fail('pixel/game')};
 const read=async ref=>(await F.getDocFromServer(ref)).data();
 const google=new A.GoogleAuthProvider();
 google.setCustomParameters({prompt:'select_account'});
 async function deleteAccount(password){
  const u=user();
  if(u.providerData.some(x=>x.providerId==='password'))await A.reauthenticateWithCredential(u,A.EmailAuthProvider.credential(u.email,password));
  else await A.reauthenticateWithPopup(u,google);
  await connectDatabase();
  const batch=F.writeBatch(db);
  for(const id of ids)for(const path of ['history','collections'])batch.delete(doc(u.uid,path,id));
  for(const game of ['lili','ayla-puzzle','hyper-drive','yarn-quest','all-stars'])batch.delete(doc(u.uid,'achievementsV2',game));
  batch.delete(doc(u.uid));await batch.commit();
  try{await A.deleteUser(u)}catch(e){e.pixelDeleted=true;throw e}
 }
 // Ficha pública, sem dados pessoais. A regra approved valida o hash exato.
 const releasePayload = "{\"name\":\"Pixel All Stars Party\",\"cover\":6,\"order\":6,\"medals\":[{\"id\":\"all_stars_01\",\"rank\":\"bronze\",\"name\":\"Primeiro festival\",\"description\":\"Conclua 1 partida de tabuleiro.\",\"rarity\":\"uncommon\",\"category\":\"Tabuleiro\"},{\"id\":\"all_stars_02\",\"rank\":\"bronze\",\"name\":\"Festa em andamento\",\"description\":\"Conclua 3 partidas de tabuleiro.\",\"rarity\":\"uncommon\",\"category\":\"Tabuleiro\"},{\"id\":\"all_stars_03\",\"rank\":\"bronze\",\"name\":\"Primeira coroa\",\"description\":\"Vença 1 partida de tabuleiro.\",\"rarity\":\"uncommon\",\"category\":\"Tabuleiro\"},{\"id\":\"all_stars_04\",\"rank\":\"bronze\",\"name\":\"Hora do minigame\",\"description\":\"Conclua 5 minigames jogáveis.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_05\",\"rank\":\"bronze\",\"name\":\"Cinco vitórias\",\"description\":\"Vença 5 minigames.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_06\",\"rank\":\"bronze\",\"name\":\"Explorador de desafios\",\"description\":\"Conclua 5 minigames diferentes.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_07\",\"rank\":\"bronze\",\"name\":\"Roteiro de festa\",\"description\":\"Conclua partidas em 3 mapas diferentes.\",\"rarity\":\"uncommon\",\"category\":\"Mapas\"},{\"id\":\"all_stars_08\",\"rank\":\"bronze\",\"name\":\"Elenco em ação\",\"description\":\"Conclua partidas com 3 personagens diferentes.\",\"rarity\":\"uncommon\",\"category\":\"Personagens\"},{\"id\":\"all_stars_09\",\"rank\":\"bronze\",\"name\":\"Cofrinho de ouro\",\"description\":\"Ganhe 100 moedas em partidas concluídas.\",\"rarity\":\"uncommon\",\"category\":\"Coleção\"},{\"id\":\"all_stars_10\",\"rank\":\"bronze\",\"name\":\"Bolsa de surpresas\",\"description\":\"Use 10 itens em partidas concluídas.\",\"rarity\":\"uncommon\",\"category\":\"Coleção\"},{\"id\":\"all_stars_11\",\"rank\":\"bronze\",\"name\":\"Céu estrelado\",\"description\":\"Some 10 Pixel Stars em partidas concluídas.\",\"rarity\":\"uncommon\",\"category\":\"Coleção\"},{\"id\":\"all_stars_12\",\"rank\":\"bronze\",\"name\":\"Aquecimento\",\"description\":\"Conclua 5 minigames no modo livre.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_13\",\"rank\":\"bronze\",\"name\":\"Festa em companhia\",\"description\":\"Conclua uma partida com 2 ou mais jogadores humanos.\",\"rarity\":\"uncommon\",\"category\":\"Tabuleiro\"},{\"id\":\"all_stars_14\",\"rank\":\"bronze\",\"name\":\"Caçador de estrelas\",\"description\":\"Vença o minigame Chuva de Estrelas.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_15\",\"rank\":\"bronze\",\"name\":\"Sobrevivente cósmico\",\"description\":\"Vença o minigame Fuja dos Meteoros.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_16\",\"rank\":\"bronze\",\"name\":\"Rei da pista\",\"description\":\"Vença o minigame Corrida Maluca.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_17\",\"rank\":\"bronze\",\"name\":\"Pescador de pixels\",\"description\":\"Vença o minigame Pescaria Pixel.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_18\",\"rank\":\"bronze\",\"name\":\"Artista da festa\",\"description\":\"Vença o minigame Guerra de Tinta.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_19\",\"rank\":\"bronze\",\"name\":\"Estouro colorido\",\"description\":\"Vença o minigame Festival de Balões.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_20\",\"rank\":\"bronze\",\"name\":\"Entrega perfeita\",\"description\":\"Vença o minigame Entrega Expressa.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_21\",\"rank\":\"bronze\",\"name\":\"Patins de ouro\",\"description\":\"Vença o minigame Patinação Maluca.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_22\",\"rank\":\"bronze\",\"name\":\"Dono da arena\",\"description\":\"Vença o minigame Rei da Plataforma.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_23\",\"rank\":\"bronze\",\"name\":\"Salto campeão\",\"description\":\"Vença o minigame Pula-Pula.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_24\",\"rank\":\"bronze\",\"name\":\"Chef do festival\",\"description\":\"Vença o minigame Cozinha Caótica.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_25\",\"rank\":\"bronze\",\"name\":\"Jardineiro de elite\",\"description\":\"Vença o minigame Jardim Encantado.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_26\",\"rank\":\"bronze\",\"name\":\"Guardião das chamas\",\"description\":\"Vença o minigame Labirinto das Chamas.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_27\",\"rank\":\"bronze\",\"name\":\"Cesta campeã\",\"description\":\"Vença o minigame Cesta de Frutas.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_28\",\"rank\":\"bronze\",\"name\":\"Tesouro encontrado\",\"description\":\"Vença o minigame Caça ao Tesouro.\",\"rarity\":\"uncommon\",\"category\":\"Minigames\"},{\"id\":\"all_stars_29\",\"rank\":\"silver\",\"name\":\"Festival veterano\",\"description\":\"Conclua 10 partidas de tabuleiro.\",\"rarity\":\"rare\",\"category\":\"Tabuleiro\"},{\"id\":\"all_stars_30\",\"rank\":\"silver\",\"name\":\"Cinco coroas\",\"description\":\"Vença 5 partidas de tabuleiro.\",\"rarity\":\"rare\",\"category\":\"Tabuleiro\"},{\"id\":\"all_stars_31\",\"rank\":\"silver\",\"name\":\"Maratona de desafios\",\"description\":\"Conclua 50 minigames.\",\"rarity\":\"rare\",\"category\":\"Minigames\"},{\"id\":\"all_stars_32\",\"rank\":\"silver\",\"name\":\"Colecionador de vitórias\",\"description\":\"Vença 25 minigames.\",\"rarity\":\"rare\",\"category\":\"Minigames\"},{\"id\":\"all_stars_33\",\"rank\":\"silver\",\"name\":\"Passaporte dos minigames\",\"description\":\"Conclua os 15 minigames diferentes.\",\"rarity\":\"rare\",\"category\":\"Minigames\"},{\"id\":\"all_stars_34\",\"rank\":\"silver\",\"name\":\"Campeão versátil\",\"description\":\"Vença os 15 minigames diferentes.\",\"rarity\":\"rare\",\"category\":\"Minigames\"},{\"id\":\"all_stars_35\",\"rank\":\"silver\",\"name\":\"Volta ao universo Pixel\",\"description\":\"Conclua partidas nos 9 mapas.\",\"rarity\":\"rare\",\"category\":\"Mapas\"},{\"id\":\"all_stars_36\",\"rank\":\"silver\",\"name\":\"Metade do elenco\",\"description\":\"Conclua partidas com 12 personagens diferentes.\",\"rarity\":\"rare\",\"category\":\"Personagens\"},{\"id\":\"all_stars_37\",\"rank\":\"silver\",\"name\":\"Tesouraria Pixel\",\"description\":\"Ganhe 1.000 moedas em partidas concluídas.\",\"rarity\":\"rare\",\"category\":\"Coleção\"},{\"id\":\"all_stars_38\",\"rank\":\"silver\",\"name\":\"Estrategista\",\"description\":\"Use 50 itens em partidas concluídas.\",\"rarity\":\"rare\",\"category\":\"Coleção\"},{\"id\":\"all_stars_39\",\"rank\":\"silver\",\"name\":\"Constelação\",\"description\":\"Some 60 Pixel Stars em partidas concluídas.\",\"rarity\":\"rare\",\"category\":\"Coleção\"},{\"id\":\"all_stars_40\",\"rank\":\"silver\",\"name\":\"Contra os melhores\",\"description\":\"Vença 3 partidas solo contra CPUs no difícil.\",\"rarity\":\"rare\",\"category\":\"Tabuleiro\"},{\"id\":\"all_stars_41\",\"rank\":\"silver\",\"name\":\"Dez rodadas de glória\",\"description\":\"Vença uma partida de 10 rodadas ou mais.\",\"rarity\":\"rare\",\"category\":\"Tabuleiro\"},{\"id\":\"all_stars_42\",\"rank\":\"silver\",\"name\":\"Resistência de campeão\",\"description\":\"Vença uma partida de 15 rodadas ou mais.\",\"rarity\":\"rare\",\"category\":\"Tabuleiro\"},{\"id\":\"all_stars_43\",\"rank\":\"silver\",\"name\":\"Até o último dado\",\"description\":\"Conclua uma partida de 20 rodadas.\",\"rarity\":\"rare\",\"category\":\"Tabuleiro\"},{\"id\":\"all_stars_44\",\"rank\":\"silver\",\"name\":\"Herói solitário\",\"description\":\"Vença 5 partidas solo.\",\"rarity\":\"rare\",\"category\":\"Tabuleiro\"},{\"id\":\"all_stars_45\",\"rank\":\"silver\",\"name\":\"Rei da reunião\",\"description\":\"Vença 3 partidas com 2 ou mais jogadores humanos.\",\"rarity\":\"rare\",\"category\":\"Tabuleiro\"},{\"id\":\"all_stars_46\",\"rank\":\"silver\",\"name\":\"Treino de mestre\",\"description\":\"Conclua 30 minigames no modo livre.\",\"rarity\":\"rare\",\"category\":\"Minigames\"},{\"id\":\"all_stars_47\",\"rank\":\"silver\",\"name\":\"Trinca vencedora\",\"description\":\"Vença 3 minigames consecutivos.\",\"rarity\":\"rare\",\"category\":\"Minigames\"},{\"id\":\"all_stars_48\",\"rank\":\"silver\",\"name\":\"Cinco territórios\",\"description\":\"Vença partidas em 5 mapas diferentes.\",\"rarity\":\"rare\",\"category\":\"Mapas\"},{\"id\":\"all_stars_49\",\"rank\":\"gold\",\"name\":\"Festival infinito\",\"description\":\"Conclua 30 partidas de tabuleiro.\",\"rarity\":\"ultra_rare\",\"category\":\"Tabuleiro\"},{\"id\":\"all_stars_50\",\"rank\":\"gold\",\"name\":\"Imperador da festa\",\"description\":\"Vença 15 partidas de tabuleiro.\",\"rarity\":\"ultra_rare\",\"category\":\"Tabuleiro\"},{\"id\":\"all_stars_51\",\"rank\":\"gold\",\"name\":\"Centenário dos minigames\",\"description\":\"Vença 100 minigames.\",\"rarity\":\"ultra_rare\",\"category\":\"Minigames\"},{\"id\":\"all_stars_52\",\"rank\":\"gold\",\"name\":\"Domínio dos nove mundos\",\"description\":\"Vença partidas nos 9 mapas.\",\"rarity\":\"ultra_rare\",\"category\":\"Mapas\"},{\"id\":\"all_stars_53\",\"rank\":\"gold\",\"name\":\"Todos os astros\",\"description\":\"Conclua partidas com os 24 personagens.\",\"rarity\":\"ultra_rare\",\"category\":\"Personagens\"},{\"id\":\"all_stars_54\",\"rank\":\"gold\",\"name\":\"Lenda do difícil\",\"description\":\"Vença 10 partidas solo contra CPUs no difícil.\",\"rarity\":\"ultra_rare\",\"category\":\"Tabuleiro\"},{\"id\":\"all_stars_55\",\"rank\":\"gold\",\"name\":\"Grande final\",\"description\":\"Vença uma partida solo de 20 rodadas contra CPUs no difícil.\",\"rarity\":\"ultra_rare\",\"category\":\"Tabuleiro\"},{\"id\":\"all_stars_56\",\"rank\":\"gold\",\"name\":\"Fortuna estelar\",\"description\":\"Ganhe 5.000 moedas em partidas concluídas.\",\"rarity\":\"ultra_rare\",\"category\":\"Coleção\"},{\"id\":\"all_stars_57\",\"rank\":\"pixel\",\"name\":\"Pixel All Star absoluto\",\"description\":\"Desbloqueie as outras 56 conquistas.\",\"rarity\":\"legendary\",\"category\":\"Pixel\"}],\"legacy\":{},\"pixelId\":\"all_stars_57\",\"required\":[\"all_stars_01\",\"all_stars_02\",\"all_stars_03\",\"all_stars_04\",\"all_stars_05\",\"all_stars_06\",\"all_stars_07\",\"all_stars_08\",\"all_stars_09\",\"all_stars_10\",\"all_stars_11\",\"all_stars_12\",\"all_stars_13\",\"all_stars_14\",\"all_stars_15\",\"all_stars_16\",\"all_stars_17\",\"all_stars_18\",\"all_stars_19\",\"all_stars_20\",\"all_stars_21\",\"all_stars_22\",\"all_stars_23\",\"all_stars_24\",\"all_stars_25\",\"all_stars_26\",\"all_stars_27\",\"all_stars_28\",\"all_stars_29\",\"all_stars_30\",\"all_stars_31\",\"all_stars_32\",\"all_stars_33\",\"all_stars_34\",\"all_stars_35\",\"all_stars_36\",\"all_stars_37\",\"all_stars_38\",\"all_stars_39\",\"all_stars_40\",\"all_stars_41\",\"all_stars_42\",\"all_stars_43\",\"all_stars_44\",\"all_stars_45\",\"all_stars_46\",\"all_stars_47\",\"all_stars_48\",\"all_stars_49\",\"all_stars_50\",\"all_stars_51\",\"all_stars_52\",\"all_stars_53\",\"all_stars_54\",\"all_stars_55\",\"all_stars_56\"]}";
 let publishing=null, published=false;
 async function publishRelease(){
  const uid=verified().uid;
  if(published)return true;
  if(publishing)return publishing;
  publishing=(async()=>{
   await connectDatabase();
   if(auth.currentUser?.uid!==uid)fail('auth/user-mismatch');
   const ref=F.doc(db,'pixelReleases','all-stars');
   const old=await read(ref);
   if(auth.currentUser?.uid!==uid)fail('auth/user-mismatch');
   if(old?.payload!==releasePayload)await F.setDoc(ref,{payload:releasePayload});
   published=true;return true;
  })();
  try{return await publishing}finally{publishing=null}
 }
 function announce(){
  if(auth.currentUser?.emailVerified)void publishRelease().catch(e=>console.warn('Pixel Medals: ficha All Stars Party',e.code||e.message));
 }
 A.onAuthStateChanged(auth,announce);
 async function readMedals(game,uid){
  check(game);if(game==='all-stars')announce();await connectDatabase();
  const flags=await read(doc(uid,isV2(game)?'achievementsV2':'collections',game))||{};
  return summarizeAchievements(game,flags);
 }
 async function unlockAchievements(game,requested){
  check(game);if(game==='all-stars')announce();const medals=getAchievements(game);
  if(!Array.isArray(requested)||requested.length>medals.length)fail('pixel/achievement');
  const unique=[...new Set(requested)];
  if(unique.some(id=>!medals.some(m=>m.id===id&&m.rank!=='pixel')))fail('pixel/achievement');
  const uid=verified().uid;
  await connectDatabase();if(auth.currentUser?.uid!==uid)fail('auth/user-mismatch');
  const ref=doc(uid,isV2(game)?'achievementsV2':'collections',game);
  return F.runTransaction(db,async tx=>{
   if(auth.currentUser?.uid!==uid)fail('auth/user-mismatch');
   const flags=(await tx.get(ref)).data()||{};
   const {next,added}=planUnlocks(game,flags,unique);
   if(added.length)tx.set(ref,next);
   return added;
  });
 }
 const unlockAchievement=(game,id)=>unlockAchievements(game,[id]);
 return Object.freeze({
  getAchievements, unlockAchievement, unlockAchievements, publishRelease,
  async achievements(game,uid=user().uid){return readMedals(game,uid)},
  get currentUser(){return auth.currentUser},
  observe:fn=>A.onAuthStateChanged(auth,fn),
  login:(email,password)=>A.signInWithEmailAndPassword(auth,email.trim(),password),
  google:()=>A.signInWithPopup(auth,google),
  async register(email,password){
   const {user:u}=await A.createUserWithEmailAndPassword(auth,email.trim(),password);
   auth.languageCode='pt-BR';
   try{await A.sendEmailVerification(u)}
   catch(error){error.pixelAccountCreated=true;throw error}
   return u
  },
  async resend(){
   const u=user();
   if(await refresh())return false;
   if(auth.currentUser?.uid!==u.uid)fail('auth/user-mismatch');
   auth.languageCode='pt-BR';
   await A.sendEmailVerification(u);
   return true
  },
  refresh,
  reset:email=>A.sendPasswordResetEmail(auth,email.trim()),
  logout:()=>A.signOut(auth),deleteAccount,
  async getProfile(uid=user().uid){await connectDatabase();return read(doc(uid))},
  async saveProfile({nickname,avatar,visible}){
   nickname=nickname.trim();
   if(!avatars.includes(avatar)||nickname.length<2||nickname.length>24||/[<>\r\n]/.test(nickname))fail('pixel/name');
   await connectDatabase();await F.setDoc(doc(verified().uid),{nickname,avatar,visible:visible===true})
  },
  async collection(game,uid=user().uid){
   check(game);await connectDatabase();if(isV2(game))return readMedals(game,uid);const flags=await read(doc(uid,'collections',game))||{};
   const earned=ranks.filter(r=>flags[r]===true);
   return {game,earned,percent:earned.length*25}
  },
  async history(){
   const uid=verified().uid;
   await connectDatabase();const results=await Promise.all(ids.map(async game=>({game,when:(await read(doc(uid,'history',game)))?.lastPlayed?.toDate()})));
   return results.filter(x=>x.when).sort((a,b)=>b.when-a.when)
  },
  async recordPlay(game){
   check(game);if(game==='all-stars')announce();await connectDatabase();await F.setDoc(doc(verified().uid,'history',game),{lastPlayed:F.serverTimestamp()})
  },
  async unlock(game,rank){
   check(game);if(isV2(game))fail('pixel/use-unlockAchievement');if(!ranks.slice(0,3).includes(rank))fail('pixel/rank');
   await connectDatabase();const ref=doc(verified().uid,'collections',game);
   return F.runTransaction(db,async tx=>{
    const flags=(await tx.get(ref)).data()||{};
    if(flags[rank])return [];
    const added=[rank];flags[rank]=true;
    if(flags.bronze&&flags.silver&&flags.gold){flags.pixel=true;added.push('pixel')}
    tx.set(ref,flags);return added
   })
  }
 })
}
