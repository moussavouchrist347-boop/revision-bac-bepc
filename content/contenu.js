window.CONTENU = {
  "edition": "2026.1",
  "miseAJour": "2026-12-05",
  "editeur": "ÉDITIONS DE BRAZZAVILLE",
  "niveaux": [
    {
      "id": "terminale-d",
      "nom": "Terminale D",
      "examen": "BAC",
      "matieres": [
        {
          "id": "maths-td",
          "nom": "Mathématiques",
          "chapitres": [
            {
              "id": "td-limites",
              "titre": "Limites et continuité",
              "minutes": 14,
              "resume": "Comprendre ce que vaut une fonction quand la variable s'approche d'une valeur, et reconnaître les fonctions sans rupture.",
              "sections": [
                {
                  "titre": "La limite, une valeur approchée",
                  "paragraphes": [
                    "Étudier la limite d'une fonction en un point, c'est répondre à une question simple : lorsque x s'approche autant qu'on veut d'un nombre a, que devient f(x) ? La réponse n'exige pas que la fonction soit définie en a. Elle décrit le comportement aux alentours.",
                    "On écrit lim f(x) = L quand x tend vers a. Cela signifie que l'on peut rendre f(x) aussi proche de L que l'on veut, à condition de prendre x suffisamment proche de a. Si aucune valeur ne s'impose, on dit que la limite n'existe pas, ou qu'elle est infinie."
                  ]
                },
                {
                  "titre": "Les formes indéterminées",
                  "paragraphes": [
                    "En remplaçant x par a dans l'expression, on tombe parfois sur 0/0 ou sur infini moins infini. Ce résultat ne veut rien dire : il indique seulement qu'il faut transformer l'expression avant de conclure.",
                    "Les trois transformations utiles au BAC sont la factorisation du numérateur et du dénominateur, la multiplication par l'expression conjuguée quand une racine apparaît, et la mise en facteur du terme de plus haut degré."
                  ]
                },
                {
                  "titre": "Continuité",
                  "paragraphes": [
                    "Une fonction est continue en a lorsque sa limite en a existe et vaut f(a). Autrement dit, on peut tracer la courbe sans lever le crayon. Les polynômes, les fractions rationnelles sur leur domaine, la racine carrée sur les positifs, l'exponentielle et le logarithme sont continus.",
                    "Le théorème des valeurs intermédiaires en découle : sur un intervalle où la fonction est continue, elle prend toutes les valeurs comprises entre celles prises aux extrémités. C'est lui qui justifie l'existence d'une solution à f(x) = k avant de la localiser."
                  ]
                }
              ],
              "definitions": [
                {
                  "terme": "Limite finie en a",
                  "texte": "On dit que f admet pour limite L en a si tout intervalle ouvert contenant L contient toutes les valeurs f(x) pour x suffisamment proche de a."
                },
                {
                  "terme": "Continuité en un point",
                  "texte": "f est continue en a si f est définie en a et si la limite de f en a est égale à f(a)."
                }
              ],
              "formules": [
                {
                  "texte": "lim (x² − 1)/(x − 1) = 2 quand x tend vers 1",
                  "numero": "(1.1)"
                },
                {
                  "texte": "lim (1 + 1/n) puissance n = e quand n tend vers l'infini",
                  "numero": "(1.2)"
                }
              ],
              "points": [
                "Toujours remplacer d'abord : si le calcul donne un nombre, la réponse est immédiate.",
                "0/0 n'est pas une réponse, c'est le signal qu'il faut factoriser.",
                "Une limite n'exige pas que la fonction soit définie au point.",
                "La continuité sert à justifier l'existence d'une solution, pas à la calculer."
              ],
              "qcm": [
                {
                  "q": "Que vaut lim de (x² − 1)/(x − 1) quand x tend vers 1 ?",
                  "options": [
                    "0",
                    "1",
                    "2",
                    "La limite n'existe pas"
                  ],
                  "bonne": 2,
                  "explication": "x² − 1 = (x − 1)(x + 1) : après simplification il reste x + 1, qui vaut 2 quand x tend vers 1."
                },
                {
                  "q": "Que vaut lim de (3x + 1)/(x − 2) quand x tend vers 2 par valeurs supérieures ?",
                  "options": [
                    "+ infini",
                    "− infini",
                    "3",
                    "0"
                  ],
                  "bonne": 0,
                  "explication": "Le numérateur tend vers 7 et le dénominateur vers 0 en restant positif : le quotient part vers + infini."
                },
                {
                  "q": "Une fonction peut-elle avoir une limite en a sans être définie en a ?",
                  "options": [
                    "Non, jamais",
                    "Oui, c'est le cas usuel",
                    "Seulement si elle est continue",
                    "Seulement en zéro"
                  ],
                  "bonne": 1,
                  "explication": "La limite décrit le voisinage du point, pas la valeur au point."
                },
                {
                  "q": "Que signifie 0/0 dans un calcul de limite ?",
                  "options": [
                    "La limite vaut zéro",
                    "Une forme indéterminée",
                    "Une erreur de calcul",
                    "La limite est infinie"
                  ],
                  "bonne": 1,
                  "explication": "C'est une forme indéterminée : il faut transformer l'expression."
                },
                {
                  "q": "La fonction racine carrée est continue sur :",
                  "options": [
                    "Tous les réels",
                    "Les réels strictement positifs seulement",
                    "Les réels positifs",
                    "Aucun intervalle"
                  ],
                  "bonne": 2,
                  "explication": "Elle est définie et continue sur l'intervalle des réels positifs."
                },
                {
                  "q": "Que vaut lim de (2x² + 3)/(x² − 1) quand x tend vers + infini ?",
                  "options": [
                    "0",
                    "2",
                    "+ infini",
                    "3"
                  ],
                  "bonne": 1,
                  "explication": "On factorise par x² : le quotient tend vers 2/1, soit 2."
                },
                {
                  "q": "Le théorème des valeurs intermédiaires exige :",
                  "options": [
                    "Que la fonction soit dérivable",
                    "Que la fonction soit continue sur l'intervalle",
                    "Que la fonction soit croissante",
                    "Que la fonction soit positive"
                  ],
                  "bonne": 1,
                  "explication": "La continuité suffit ; la monotonie n'est pas nécessaire."
                },
                {
                  "q": "lim de sin(x)/x quand x tend vers 0 vaut :",
                  "options": [
                    "0",
                    "1",
                    "L'infini",
                    "On ne peut pas savoir"
                  ],
                  "bonne": 1,
                  "explication": "C'est une limite de référence, égale à 1."
                },
                {
                  "q": "Si f est continue sur [0 ; 2], f(0) = −1 et f(2) = 3, alors f(x) = 0 :",
                  "options": [
                    "N'a aucune solution",
                    "Admet au moins une solution entre 0 et 2",
                    "Admet exactement deux solutions",
                    "N'a de solution que si f est croissante"
                  ],
                  "bonne": 1,
                  "explication": "Zéro est compris entre −1 et 3 : le théorème garantit au moins une solution."
                },
                {
                  "q": "Pour lever une indétermination avec une racine, on multiplie par :",
                  "options": [
                    "Le conjugué",
                    "Le numérateur",
                    "La dérivée",
                    "Zéro"
                  ],
                  "bonne": 0,
                  "explication": "L'expression conjuguée fait disparaître la racine."
                }
              ],
              "exercices": [
                {
                  "enonce": "Calculer la limite en 3 de f(x) = (x² − 9)/(x − 3).",
                  "bareme": "4 points",
                  "etapes": [
                    "On remplace : (9 − 9)/(3 − 3) donne 0/0. C'est une forme indéterminée.",
                    "On factorise le numérateur : x² − 9 = (x − 3)(x + 3).",
                    "On simplifie par (x − 3), valable pour x différent de 3 : f(x) = x + 3.",
                    "On conclut : la limite vaut 3 + 3, soit 6."
                  ]
                },
                {
                  "enonce": "Montrer que l'équation x³ + x − 1 = 0 admet une solution dans l'intervalle ouvert entre 0 et 1.",
                  "bareme": "4 points",
                  "etapes": [
                    "On pose f(x) = x³ + x − 1. C'est un polynôme, donc continu sur [0 ; 1].",
                    "On calcule f(0) = −1 et f(1) = 1.",
                    "Zéro est compris entre −1 et 1, donc il existe au moins un réel c entre 0 et 1 tel que f(c) = 0.",
                    "Comme f est strictement croissante sur [0 ; 1], cette solution est unique."
                  ]
                }
              ]
            },
            {
              "id": "td-derivation",
              "titre": "Dérivation et étude de fonction",
              "minutes": 16,
              "resume": "Calculer une dérivée, lire son signe, et en déduire le tableau de variation complet.",
              "sections": [
                {
                  "titre": "Ce que mesure la dérivée",
                  "paragraphes": [
                    "La dérivée en un point est le coefficient directeur de la tangente à la courbe en ce point. Elle mesure la vitesse de variation : positive là où la courbe monte, négative là où elle descend, nulle aux sommets.",
                    "Le nombre dérivé se définit comme la limite du taux d'accroissement entre a et a + h lorsque h tend vers zéro. En pratique, on applique les formules de dérivation."
                  ]
                },
                {
                  "titre": "Les formules à connaître",
                  "paragraphes": [
                    "Les dérivées des fonctions usuelles et les règles de somme, de produit et de quotient suffisent pour tous les exercices du baccalauréat. Il faut les connaître sans hésitation : une erreur de dérivée fausse tout le tableau.",
                    "Pour une fonction composée, on applique la règle de la chaîne : la dérivée de g(u(x)) est u'(x) multipliée par g'(u(x))."
                  ]
                },
                {
                  "titre": "Le tableau de variation",
                  "paragraphes": [
                    "On dérive, on factorise, puis on étudie le signe de la dérivée. Le signe se lit sur un tableau, avec les valeurs qui annulent la dérivée, les limites aux bornes, et les flèches de variation.",
                    "Un extremum local apparaît là où la dérivée change de signe : de positif à négatif, c'est un maximum ; de négatif à positif, un minimum."
                  ]
                }
              ],
              "definitions": [
                {
                  "terme": "Nombre dérivé",
                  "texte": "Limite, quand h tend vers 0, du quotient (f(a + h) − f(a))/h. C'est le coefficient directeur de la tangente en a."
                },
                {
                  "terme": "Point critique",
                  "texte": "Valeur de x pour laquelle la dérivée s'annule ou n'existe pas."
                }
              ],
              "formules": [
                {
                  "texte": "(u v)' = u' v + u v'",
                  "numero": "(2.1)"
                },
                {
                  "texte": "(u/v)' = (u' v − u v')/v²",
                  "numero": "(2.2)"
                },
                {
                  "texte": "(g(u))' = u' fois g'(u)",
                  "numero": "(2.3)"
                }
              ],
              "points": [
                "Dériver d'abord, factoriser ensuite : le signe se lit sur une forme factorisée.",
                "Le dénominateur au carré est toujours positif : il ne change jamais le signe.",
                "Un extremum exige un changement de signe, pas seulement une dérivée nulle.",
                "Toujours vérifier une dérivée sur un point simple avant de bâtir le tableau."
              ],
              "qcm": [
                {
                  "q": "La dérivée de x³ est :",
                  "options": [
                    "3x",
                    "3x²",
                    "x²",
                    "x puissance 4 sur 4"
                  ],
                  "bonne": 1,
                  "explication": "La règle donne n x puissance n−1, soit 3x²."
                },
                {
                  "q": "La dérivée de 1/x est :",
                  "options": [
                    "1/x²",
                    "−1/x²",
                    "ln x",
                    "−1/x"
                  ],
                  "bonne": 1,
                  "explication": "La dérivée de x puissance −1 est −x puissance −2."
                },
                {
                  "q": "Si f'(a) = 0 et f' passe de + à − en a, alors f(a) est :",
                  "options": [
                    "Un minimum",
                    "Un maximum",
                    "Un point d'inflexion",
                    "Une asymptote"
                  ],
                  "bonne": 1,
                  "explication": "La fonction monte puis descend : c'est un maximum local."
                },
                {
                  "q": "La dérivée de e puissance 2x est :",
                  "options": [
                    "e puissance 2x",
                    "2 e puissance 2x",
                    "e puissance 2x divisé par 2",
                    "2x e puissance 2x"
                  ],
                  "bonne": 1,
                  "explication": "Règle de la chaîne : 2 fois e puissance 2x."
                },
                {
                  "q": "La dérivée de ln(x) sur les réels positifs est :",
                  "options": [
                    "1/x",
                    "x",
                    "e puissance x",
                    "ln x divisé par x"
                  ],
                  "bonne": 0,
                  "explication": "C'est la dérivée de référence du logarithme népérien."
                },
                {
                  "q": "Le coefficient directeur de la tangente en a vaut :",
                  "options": [
                    "f(a)",
                    "f'(a)",
                    "a",
                    "0"
                  ],
                  "bonne": 1,
                  "explication": "C'est la définition du nombre dérivé."
                },
                {
                  "q": "La dérivée de x fois ln(x) est :",
                  "options": [
                    "ln(x)",
                    "1",
                    "ln(x) + 1",
                    "x divisé par ln(x)"
                  ],
                  "bonne": 2,
                  "explication": "Produit : 1 fois ln(x) + x fois 1/x, soit ln(x) + 1."
                },
                {
                  "q": "Une fonction dont la dérivée est strictement négative sur un intervalle est :",
                  "options": [
                    "Constante",
                    "Croissante",
                    "Décroissante",
                    "Paire"
                  ],
                  "bonne": 2,
                  "explication": "Le signe de la dérivée donne le sens de variation."
                },
                {
                  "q": "La dérivée de (x + 1)² est :",
                  "options": [
                    "2(x + 1)",
                    "x + 1",
                    "2x",
                    "2x + 1"
                  ],
                  "bonne": 0,
                  "explication": "Composée : 1 fois 2(x + 1)."
                },
                {
                  "q": "Le tableau de variation sert à :",
                  "options": [
                    "Calculer la dérivée",
                    "Lire le sens de variation et les extremums",
                    "Tracer la tangente",
                    "Factoriser"
                  ],
                  "bonne": 1,
                  "explication": "Il résume le signe de f' et les variations de f."
                }
              ],
              "exercices": [
                {
                  "enonce": "Étudier les variations de f(x) = x³ − 3x sur l'ensemble des réels.",
                  "bareme": "6 points",
                  "etapes": [
                    "On dérive : f'(x) = 3x² − 3.",
                    "On factorise : f'(x) = 3(x − 1)(x + 1). Les points critiques sont −1 et 1.",
                    "Signe : positif à l'extérieur de l'intervalle, négatif à l'intérieur.",
                    "Conclusion : f croît jusqu'à −1, décroît entre −1 et 1, croît ensuite. Maximum local f(−1) = 2, minimum local f(1) = −2."
                  ]
                },
                {
                  "enonce": "Déterminer la tangente à la courbe de f(x) = x² en x = 2.",
                  "bareme": "3 points",
                  "etapes": [
                    "On calcule f(2) = 4 : le point de contact est (2 ; 4).",
                    "On dérive : f'(x) = 2x, donc f'(2) = 4.",
                    "L'équation est y = f'(2)(x − 2) + f(2), soit y = 4x − 4."
                  ]
                }
              ]
            },
            {
              "id": "td-exponentielle",
              "titre": "Fonction exponentielle",
              "minutes": 13,
              "resume": "La fonction qui croît à la vitesse de sa propre valeur : propriétés, dérivée, limites et équations.",
              "sections": [
                {
                  "titre": "Définition et propriétés",
                  "paragraphes": [
                    "La fonction exponentielle est l'unique fonction dérivable sur les réels, égale à sa propre dérivée, et qui vaut 1 en zéro. On la note exp, ou e puissance x, où e vaut environ 2,718.",
                    "Elle transforme les sommes en produits : e puissance a+b égale e puissance a fois e puissance b. De là viennent toutes les autres règles : inverse, quotient, puissance d'une puissance."
                  ]
                },
                {
                  "titre": "Étude de la fonction",
                  "paragraphes": [
                    "Elle est strictement croissante, toujours strictement positive, et sa courbe passe par le point (0 ; 1). En moins l'infini elle tend vers 0, en plus l'infini vers l'infini.",
                    "Sa croissance dépasse celle de toute puissance : e puissance x divisé par x puissance n tend vers l'infini. C'est ce qui définit les croissances exponentielles."
                  ]
                },
                {
                  "titre": "Équations et inéquations",
                  "paragraphes": [
                    "Comme la fonction est strictement croissante, e puissance a égale e puissance b équivaut à a = b. On ramène ainsi toute équation exponentielle à une équation algébrique.",
                    "Quand l'équation contient à la fois e puissance x et e puissance 2x, on pose X = e puissance x, on résout en X, puis on ne retient que les solutions strictement positives."
                  ]
                }
              ],
              "definitions": [
                {
                  "terme": "Exponentielle",
                  "texte": "Unique fonction f dérivable sur les réels telle que f' = f et f(0) = 1."
                },
                {
                  "terme": "Nombre e",
                  "texte": "Valeur de la fonction exponentielle en 1, environ 2,71828."
                }
              ],
              "formules": [
                {
                  "texte": "e puissance (a + b) = e puissance a fois e puissance b",
                  "numero": "(3.1)"
                },
                {
                  "texte": "(e puissance u)' = u' fois e puissance u",
                  "numero": "(3.2)"
                },
                {
                  "texte": "e puissance x divisé par x puissance n tend vers + infini",
                  "numero": "(3.3)"
                }
              ],
              "points": [
                "L'exponentielle est toujours positive : l'équation e puissance x = −2 n'a aucune solution.",
                "Pour dériver e puissance u, ne jamais oublier le u'.",
                "Poser X = e puissance x transforme une équation du second degré en équation simple.",
                "e puissance 0 = 1 : c'est le point de passage obligé de la courbe."
              ],
              "qcm": [
                {
                  "q": "e puissance 0 vaut :",
                  "options": [
                    "0",
                    "1",
                    "e",
                    "L'infini"
                  ],
                  "bonne": 1,
                  "explication": "Par définition, l'exponentielle vaut 1 en zéro."
                },
                {
                  "q": "e puissance a fois e puissance b vaut :",
                  "options": [
                    "e puissance (a+b)",
                    "e puissance (a fois b)",
                    "e puissance (a−b)",
                    "e puissance a + e puissance b"
                  ],
                  "bonne": 0,
                  "explication": "L'exponentielle transforme les sommes en produits."
                },
                {
                  "q": "La dérivée de e puissance 3x est :",
                  "options": [
                    "e puissance 3x",
                    "3 e puissance 3x",
                    "e puissance 3x divisé par 3",
                    "3x e puissance 3x"
                  ],
                  "bonne": 1,
                  "explication": "u = 3x et u' = 3, donc 3 e puissance 3x."
                },
                {
                  "q": "L'équation e puissance x = −1 :",
                  "options": [
                    "A pour solution x = 0",
                    "N'a aucune solution",
                    "A pour solution ln(−1)",
                    "A deux solutions"
                  ],
                  "bonne": 1,
                  "explication": "L'exponentielle est strictement positive."
                },
                {
                  "q": "La limite de e puissance x quand x tend vers − infini est :",
                  "options": [
                    "0",
                    "1",
                    "− infini",
                    "+ infini"
                  ],
                  "bonne": 0,
                  "explication": "La courbe se rapproche de l'axe des abscisses sans le toucher."
                },
                {
                  "q": "e puissance ln 5 vaut :",
                  "options": [
                    "5",
                    "ln 5",
                    "e",
                    "1"
                  ],
                  "bonne": 0,
                  "explication": "Exponentielle et logarithme sont réciproques."
                },
                {
                  "q": "e puissance 2x fois e puissance −2x vaut :",
                  "options": [
                    "0",
                    "1",
                    "e puissance 4x",
                    "2"
                  ],
                  "bonne": 1,
                  "explication": "Les exposants s'additionnent et donnent zéro."
                },
                {
                  "q": "La fonction exponentielle est :",
                  "options": [
                    "Décroissante",
                    "Constante",
                    "Strictement croissante",
                    "Définie seulement sur les positifs"
                  ],
                  "bonne": 2,
                  "explication": "Sa dérivée est elle-même, donc toujours positive."
                },
                {
                  "q": "Pour résoudre e puissance 2x − 3 e puissance x + 2 = 0, on pose :",
                  "options": [
                    "X = x",
                    "X = e puissance x",
                    "X = 2x",
                    "X = ln x"
                  ],
                  "bonne": 1,
                  "explication": "On obtient X² − 3X + 2 = 0, avec X strictement positif."
                },
                {
                  "q": "e puissance x divisé par e puissance y vaut :",
                  "options": [
                    "e puissance (x−y)",
                    "e puissance (x fois y)",
                    "e puissance (x+y)",
                    "e puissance (y−x)"
                  ],
                  "bonne": 0,
                  "explication": "Les exposants se soustraient."
                }
              ],
              "exercices": [
                {
                  "enonce": "Résoudre dans les réels l'équation e puissance 2x − 3 e puissance x + 2 = 0.",
                  "bareme": "5 points",
                  "etapes": [
                    "On pose X = e puissance x, avec X strictement positif. L'équation devient X² − 3X + 2 = 0.",
                    "Le discriminant vaut 9 − 8 = 1, les racines sont X = 1 et X = 2.",
                    "Les deux valeurs sont positives, donc acceptables.",
                    "On revient à x : e puissance x = 1 donne x = 0, et e puissance x = 2 donne x = ln 2.",
                    "L'ensemble des solutions est {0 ; ln 2}."
                  ]
                },
                {
                  "enonce": "Étudier la limite en plus l'infini de f(x) = (e puissance x − 1) divisé par x.",
                  "bareme": "3 points",
                  "etapes": [
                    "On sépare : f(x) = e puissance x divisé par x, moins 1 divisé par x.",
                    "Or le premier terme tend vers + infini, et le second vers 0.",
                    "Par somme, f(x) tend vers + infini."
                  ]
                }
              ]
            },
            {
              "id": "td-logarithme",
              "titre": "Fonction logarithme népérien",
              "minutes": 13,
              "resume": "La réciproque de l'exponentielle : transformer les produits en sommes et résoudre les équations.",
              "sections": [
                {
                  "titre": "Définition",
                  "paragraphes": [
                    "Le logarithme népérien est défini sur les réels strictement positifs comme la réciproque de l'exponentielle. Pour tout x positif, ln x est l'unique réel y tel que e puissance y = x.",
                    "Deux égalités en découlent : e puissance ln x = x pour x positif, et ln de e puissance x = x pour tout réel x."
                  ]
                },
                {
                  "titre": "Propriétés de calcul",
                  "paragraphes": [
                    "Le logarithme transforme les produits en sommes, les quotients en différences et les puissances en produits : ln(ab) = ln a + ln b, ln(a/b) = ln a − ln b, ln(a puissance n) = n ln a.",
                    "Ces règles servent à résoudre les équations où l'inconnue est en exposant, en la faisant descendre au niveau du coefficient."
                  ]
                },
                {
                  "titre": "Étude et dérivée",
                  "paragraphes": [
                    "La fonction est strictement croissante sur son domaine, s'annule en 1, tend vers moins l'infini en zéro et vers plus l'infini en plus l'infini. Sa courbe est le symétrique de l'exponentielle par rapport à la droite y = x.",
                    "Sa dérivée est 1/x. Pour une expression composée, la dérivée de ln(u) est u' divisé par u, lorsque u est strictement positive."
                  ]
                }
              ],
              "definitions": [
                {
                  "terme": "Logarithme népérien",
                  "texte": "Fonction réciproque de l'exponentielle, définie sur les réels strictement positifs."
                },
                {
                  "terme": "Domaine de définition",
                  "texte": "Ensemble des valeurs pour lesquelles l'expression a un sens ; pour ln(u), il faut u strictement positif."
                }
              ],
              "formules": [
                {
                  "texte": "ln(ab) = ln a + ln b",
                  "numero": "(4.1)"
                },
                {
                  "texte": "ln(a/b) = ln a − ln b",
                  "numero": "(4.2)"
                },
                {
                  "texte": "(ln u)' = u' divisé par u",
                  "numero": "(4.3)"
                }
              ],
              "points": [
                "Toujours poser la condition u > 0 avant de résoudre une équation avec un logarithme.",
                "ln 1 = 0 et ln e = 1 sont les deux repères du calcul.",
                "Une somme de logarithmes devient un produit, jamais une somme de logarithmes.",
                "La dérivée de ln(u) exige u strictement positive sur l'intervalle étudié."
              ],
              "qcm": [
                {
                  "q": "ln 1 vaut :",
                  "options": [
                    "1",
                    "0",
                    "e",
                    "−1"
                  ],
                  "bonne": 1,
                  "explication": "e puissance 0 = 1, donc ln 1 = 0."
                },
                {
                  "q": "ln(a fois b) vaut :",
                  "options": [
                    "ln a fois ln b",
                    "ln a + ln b",
                    "ln a − ln b",
                    "ln a divisé par ln b"
                  ],
                  "bonne": 1,
                  "explication": "Le logarithme transforme le produit en somme."
                },
                {
                  "q": "Le domaine de définition de ln(x − 2) est :",
                  "options": [
                    "Tous les réels",
                    "x supérieur à 2",
                    "x supérieur ou égal à 2",
                    "x inférieur à 2"
                  ],
                  "bonne": 1,
                  "explication": "Il faut x − 2 strictement positif."
                },
                {
                  "q": "La dérivée de ln(x) est :",
                  "options": [
                    "1/x",
                    "x",
                    "e puissance x",
                    "−1/x²"
                  ],
                  "bonne": 0,
                  "explication": "C'est la dérivée de référence."
                },
                {
                  "q": "ln de e puissance 3 vaut :",
                  "options": [
                    "e",
                    "3",
                    "1/3",
                    "ln 3"
                  ],
                  "bonne": 1,
                  "explication": "Les fonctions sont réciproques."
                },
                {
                  "q": "La limite de ln(x) quand x tend vers 0 par valeurs positives est :",
                  "options": [
                    "0",
                    "1",
                    "− infini",
                    "+ infini"
                  ],
                  "bonne": 2,
                  "explication": "La courbe descend sans limite près de l'axe des ordonnées."
                },
                {
                  "q": "Pour résoudre e puissance x = 5, on écrit :",
                  "options": [
                    "x = 5",
                    "x = ln 5",
                    "x = e puissance 5",
                    "x = 1/5"
                  ],
                  "bonne": 1,
                  "explication": "On applique le logarithme aux deux membres."
                },
                {
                  "q": "ln(1/e) vaut :",
                  "options": [
                    "1",
                    "e",
                    "−1",
                    "0"
                  ],
                  "bonne": 2,
                  "explication": "ln 1 − ln e = 0 − 1."
                },
                {
                  "q": "La fonction ln est :",
                  "options": [
                    "Décroissante",
                    "Croissante sur les positifs",
                    "Définie sur tous les réels",
                    "Paire"
                  ],
                  "bonne": 1,
                  "explication": "Sa dérivée 1/x est positive sur son domaine."
                },
                {
                  "q": "ln de a puissance n vaut :",
                  "options": [
                    "n ln a",
                    "ln a + n",
                    "(ln a) puissance n",
                    "ln a divisé par n"
                  ],
                  "bonne": 0,
                  "explication": "La puissance sort en facteur."
                }
              ],
              "exercices": [
                {
                  "enonce": "Résoudre ln(x) + ln(x − 3) = ln 4.",
                  "bareme": "5 points",
                  "etapes": [
                    "Conditions : x > 0 et x − 3 > 0, donc x > 3.",
                    "On regroupe : ln de x(x − 3) = ln 4.",
                    "Par stricte croissance du logarithme, x(x − 3) = 4, soit x² − 3x − 4 = 0.",
                    "Le discriminant vaut 25, les racines sont 4 et −1.",
                    "Seule 4 satisfait la condition : la solution est x = 4."
                  ]
                },
                {
                  "enonce": "Dériver f(x) = ln(2x + 1).",
                  "bareme": "2 points",
                  "etapes": [
                    "On pose u = 2x + 1, strictement positif pour x supérieur à −1/2.",
                    "u' = 2, donc f'(x) = 2 divisé par (2x + 1)."
                  ]
                }
              ]
            },
            {
              "id": "td-integrales",
              "titre": "Primitives et calcul intégral",
              "minutes": 15,
              "resume": "Retrouver une fonction à partir de sa dérivée, puis mesurer l'aire sous une courbe.",
              "sections": [
                {
                  "titre": "Primitive d'une fonction",
                  "paragraphes": [
                    "Une primitive de f sur un intervalle est une fonction F dont la dérivée est f. Elle n'est jamais unique : deux primitives d'une même fonction diffèrent d'une constante.",
                    "Les primitives usuelles se lisent à l'envers des formules de dérivation : x puissance n donne x puissance n+1 divisé par n+1, 1/x donne ln x, e puissance x donne e puissance x."
                  ]
                },
                {
                  "titre": "L'intégrale",
                  "paragraphes": [
                    "L'intégrale de a à b de f est la différence F(b) − F(a), où F est une primitive quelconque de f. Le résultat ne dépend pas du choix de la primitive.",
                    "Elle représente l'aire sous la courbe, comptée positivement au-dessus de l'axe et négativement en dessous. C'est pourquoi une intégrale peut être nulle sans que la fonction soit nulle."
                  ]
                },
                {
                  "titre": "Calcul pratique",
                  "paragraphes": [
                    "Deux techniques suffisent au baccalauréat : la linéarité, qui permet de découper une somme, et l'intégration par parties, utile pour les produits comme x e puissance x ou x ln x.",
                    "Avant tout calcul, vérifier que la fonction est continue sur l'intervalle : c'est la condition d'existence de l'intégrale."
                  ]
                }
              ],
              "definitions": [
                {
                  "terme": "Primitive",
                  "texte": "Fonction F dérivable sur un intervalle telle que F' = f sur cet intervalle."
                },
                {
                  "terme": "Intégrale",
                  "texte": "Nombre F(b) − F(a), où F est une primitive de f sur l'intervalle considéré."
                }
              ],
              "formules": [
                {
                  "texte": "intégrale de a à b de f = F(b) − F(a)",
                  "numero": "(5.1)"
                },
                {
                  "texte": "intégrale de u' e puissance u = e puissance u + constante",
                  "numero": "(5.2)"
                },
                {
                  "texte": "intégration par parties : u'v donne u v moins l'intégrale de u v'",
                  "numero": "(5.3)"
                }
              ],
              "points": [
                "Toujours dériver la primitive trouvée pour vérifier.",
                "Une primitive se donne à une constante près, sauf condition initiale imposée.",
                "L'aire entre deux courbes se calcule par la différence des fonctions.",
                "L'intégration par parties sert quand le produit ne se simplifie pas autrement."
              ],
              "qcm": [
                {
                  "q": "Une primitive de f(x) = 2x est :",
                  "options": [
                    "x²",
                    "2",
                    "x² + 3",
                    "2x²"
                  ],
                  "bonne": 0,
                  "explication": "La dérivée de x² est 2x ; toute constante ajoutée convient aussi."
                },
                {
                  "q": "Une primitive de 1/x sur les positifs est :",
                  "options": [
                    "ln x",
                    "1/x²",
                    "x",
                    "e puissance x"
                  ],
                  "bonne": 0,
                  "explication": "La dérivée de ln x est 1/x."
                },
                {
                  "q": "L'intégrale de 0 à 1 de x dx vaut :",
                  "options": [
                    "0",
                    "1/2",
                    "1",
                    "2"
                  ],
                  "bonne": 1,
                  "explication": "Une primitive est x² divisé par 2, d'où 1/2."
                },
                {
                  "q": "Deux primitives d'une même fonction diffèrent :",
                  "options": [
                    "D'un facteur 2",
                    "D'une constante",
                    "De rien",
                    "D'une fonction affine"
                  ],
                  "bonne": 1,
                  "explication": "Leur différence a une dérivée nulle, donc elle est constante."
                },
                {
                  "q": "Si f est négative sur l'intervalle, son intégrale est :",
                  "options": [
                    "Positive",
                    "Nulle",
                    "Négative",
                    "Impossible à calculer"
                  ],
                  "bonne": 2,
                  "explication": "L'aire est comptée négativement sous l'axe."
                },
                {
                  "q": "Une primitive de e puissance 2x est :",
                  "options": [
                    "e puissance 2x",
                    "2 e puissance 2x",
                    "e puissance 2x divisé par 2",
                    "e puissance 2x + 2"
                  ],
                  "bonne": 2,
                  "explication": "En dérivant e puissance 2x divisé par 2 on retrouve e puissance 2x."
                },
                {
                  "q": "Pour calculer l'intégrale de x e puissance x, on utilise :",
                  "options": [
                    "Une factorisation",
                    "Une intégration par parties",
                    "Le discriminant",
                    "Le conjugué"
                  ],
                  "bonne": 1,
                  "explication": "C'est un produit de deux fonctions."
                },
                {
                  "q": "L'intégrale de a à a de f vaut toujours :",
                  "options": [
                    "1",
                    "f(a)",
                    "0",
                    "L'infini"
                  ],
                  "bonne": 2,
                  "explication": "F(a) − F(a) = 0."
                },
                {
                  "q": "La continuité de f sur l'intervalle est :",
                  "options": [
                    "Inutile",
                    "Nécessaire pour que l'intégrale existe",
                    "Suffisante pour que f soit dérivable",
                    "Équivalente à la dérivabilité"
                  ],
                  "bonne": 1,
                  "explication": "C'est la condition d'existence de l'intégrale."
                },
                {
                  "q": "L'aire entre la courbe et l'axe, pour f positive, vaut :",
                  "options": [
                    "L'intégrale de f",
                    "La dérivée de f",
                    "f(b) − f(a)",
                    "Zéro"
                  ],
                  "bonne": 0,
                  "explication": "C'est la définition géométrique de l'intégrale."
                }
              ],
              "exercices": [
                {
                  "enonce": "Calculer l'intégrale de 1 à 2 de (3x² + 1) dx.",
                  "bareme": "4 points",
                  "etapes": [
                    "On cherche une primitive : F(x) = x³ + x.",
                    "On vérifie en dérivant : 3x² + 1, c'est bien la fonction de départ.",
                    "On calcule F(2) = 10 et F(1) = 2.",
                    "L'intégrale vaut 10 − 2 = 8."
                  ]
                },
                {
                  "enonce": "Calculer l'intégrale de 0 à 1 de x e puissance x dx.",
                  "bareme": "5 points",
                  "etapes": [
                    "On pose u' = e puissance x et v = x, donc u = e puissance x et v' = 1.",
                    "L'intégrale vaut le crochet x e puissance x, moins l'intégrale de e puissance x.",
                    "Le crochet vaut e, et la seconde intégrale vaut e − 1.",
                    "Le résultat est e − (e − 1) = 1."
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "physique-td",
          "nom": "Physique-Chimie",
          "chapitres": []
        }
      ]
    },
    {
      "id": "troisieme",
      "nom": "Troisième — BEPC",
      "examen": "BEPC",
      "matieres": [
        {
          "id": "maths-3e",
          "nom": "Mathématiques",
          "chapitres": [
            {
              "id": "3e-pythagore",
              "titre": "Théorème de Pythagore",
              "minutes": 11,
              "resume": "Calculer une longueur dans un triangle rectangle, et reconnaître un triangle rectangle.",
              "sections": [
                {
                  "titre": "L'énoncé",
                  "paragraphes": [
                    "Dans un triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés. L'hypoténuse est le côté opposé à l'angle droit, et c'est toujours le plus long.",
                    "Si ABC est rectangle en A, alors BC² = AB² + AC². Cette égalité permet de calculer un côté connaissant les deux autres."
                  ]
                },
                {
                  "titre": "La réciproque",
                  "paragraphes": [
                    "La réciproque sert à prouver qu'un triangle est rectangle. On calcule séparément le carré du plus grand côté et la somme des carrés des deux autres : si les deux résultats sont égaux, le triangle est rectangle.",
                    "Si l'égalité n'est pas vérifiée, le triangle n'est pas rectangle. On peut préciser s'il est obtusangle ou acutangle selon que le carré du plus grand côté est supérieur ou inférieur à la somme."
                  ]
                }
              ],
              "definitions": [
                {
                  "terme": "Hypoténuse",
                  "texte": "Côté opposé à l'angle droit dans un triangle rectangle ; c'est le côté le plus long."
                }
              ],
              "formules": [
                {
                  "texte": "BC² = AB² + AC² pour ABC rectangle en A",
                  "numero": "(1.1)"
                }
              ],
              "points": [
                "Toujours identifier l'angle droit avant d'écrire la formule.",
                "L'hypoténuse est le côté seul dans le membre de gauche.",
                "Pour la réciproque, comparer le carré du plus grand côté à la somme des deux autres.",
                "Une longueur s'exprime en unités, une aire en unités carrées : ne pas confondre."
              ],
              "qcm": [
                {
                  "q": "Dans un triangle ABC rectangle en A, l'hypoténuse est :",
                  "options": [
                    "AB",
                    "AC",
                    "BC",
                    "Aucun côté"
                  ],
                  "bonne": 2,
                  "explication": "C'est le côté opposé à l'angle droit, donc BC."
                },
                {
                  "q": "Si AB = 3 cm et AC = 4 cm, avec ABC rectangle en A, BC vaut :",
                  "options": [
                    "5 cm",
                    "7 cm",
                    "1 cm",
                    "12 cm"
                  ],
                  "bonne": 0,
                  "explication": "BC² = 9 + 16 = 25, donc BC = 5 cm."
                },
                {
                  "q": "Un triangle de côtés 6, 8 et 10 cm est :",
                  "options": [
                    "Rectangle",
                    "Isocèle",
                    "Équilatéral",
                    "Impossible"
                  ],
                  "bonne": 0,
                  "explication": "10² = 100 et 36 + 64 = 100."
                },
                {
                  "q": "La réciproque du théorème sert à :",
                  "options": [
                    "Calculer une longueur",
                    "Prouver qu'un triangle est rectangle",
                    "Calculer une aire",
                    "Tracer un cercle"
                  ],
                  "bonne": 1,
                  "explication": "Elle part des longueurs pour conclure sur l'angle droit."
                },
                {
                  "q": "Si le carré du plus grand côté dépasse la somme des deux autres, le triangle est :",
                  "options": [
                    "Rectangle",
                    "Obtusangle",
                    "Acutangle",
                    "Équilatéral"
                  ],
                  "bonne": 1,
                  "explication": "L'angle opposé au plus grand côté est alors obtus."
                }
              ],
              "exercices": [
                {
                  "enonce": "ABC est rectangle en A, AB = 5 cm et AC = 12 cm. Calculer BC.",
                  "bareme": "3 points",
                  "etapes": [
                    "Le triangle est rectangle en A, donc BC est l'hypoténuse.",
                    "BC² = AB² + AC² = 25 + 144 = 169.",
                    "BC = 13 cm, car une longueur est positive."
                  ]
                }
              ]
            },
            {
              "id": "3e-thales",
              "titre": "Théorème de Thalès",
              "minutes": 12,
              "resume": "Calculer des longueurs dans une configuration de droites parallèles, et démontrer un parallélisme.",
              "sections": [
                {
                  "titre": "La configuration",
                  "paragraphes": [
                    "Deux droites sécantes en un point A sont coupées par deux droites parallèles. Le théorème affirme alors que les rapports des longueurs sont égaux : on obtient une proportion entre les segments des deux triangles.",
                    "La configuration la plus fréquente est celle de deux triangles emboîtés, avec un sommet commun et des bases parallèles."
                  ]
                },
                {
                  "titre": "Utilisation",
                  "paragraphes": [
                    "Pour calculer une longueur inconnue, on écrit l'égalité des trois rapports, puis on utilise le produit en croix. Il faut vérifier que les droites sont parallèles, ou que la configuration le garantit, avant d'appliquer le théorème.",
                    "La réciproque permet, à partir de l'égalité des rapports, de démontrer que deux droites sont parallèles."
                  ]
                }
              ],
              "definitions": [
                {
                  "terme": "Configuration de Thalès",
                  "texte": "Deux droites sécantes en A, coupées par deux droites parallèles en B, C et B', C'."
                }
              ],
              "formules": [
                {
                  "texte": "AB/AB' = AC/AC' = BC/B'C' si les bases sont parallèles",
                  "numero": "(2.1)"
                }
              ],
              "points": [
                "Écrire les rapports dans le même ordre, du sommet vers la base.",
                "Le produit en croix évite les erreurs de calcul.",
                "La réciproque exige de comparer les rapports dans le bon ordre.",
                "Toujours nommer la configuration avant d'écrire les égalités."
              ],
              "qcm": [
                {
                  "q": "Le théorème de Thalès s'applique quand deux droites sont :",
                  "options": [
                    "Perpendiculaires",
                    "Parallèles",
                    "Confondues",
                    "Tangentes"
                  ],
                  "bonne": 1,
                  "explication": "Les droites qui coupent les sécantes doivent être parallèles."
                },
                {
                  "q": "Si AB = 2, AB' = 5 et AC = 3, alors AC' vaut :",
                  "options": [
                    "6",
                    "7,5",
                    "1,2",
                    "5"
                  ],
                  "bonne": 1,
                  "explication": "AC' = 3 fois 5 divisé par 2 = 7,5."
                },
                {
                  "q": "La réciproque de Thalès sert à démontrer :",
                  "options": [
                    "Un angle droit",
                    "Un parallélisme",
                    "Une égalité d'aires",
                    "Une médiatrice"
                  ],
                  "bonne": 1,
                  "explication": "Elle conclut que deux droites sont parallèles."
                },
                {
                  "q": "Dans la configuration de Thalès, les triangles sont :",
                  "options": [
                    "Isométriques",
                    "Semblables",
                    "Équilatéraux",
                    "Rectangles"
                  ],
                  "bonne": 1,
                  "explication": "Leurs côtés sont proportionnels."
                },
                {
                  "q": "Les rapports de Thalès se calculent à partir du :",
                  "options": [
                    "Milieu",
                    "Sommet commun",
                    "Pied de la hauteur",
                    "Centre du cercle"
                  ],
                  "bonne": 1,
                  "explication": "On part toujours du point d'intersection des sécantes."
                }
              ],
              "exercices": [
                {
                  "enonce": "Dans un triangle ABC, M est sur AB, N sur AC, et (MN) est parallèle à (BC). AM = 3 cm, AB = 7,5 cm, MN = 4 cm. Calculer BC.",
                  "bareme": "4 points",
                  "etapes": [
                    "La configuration de Thalès s'applique car (MN) est parallèle à (BC).",
                    "On écrit AM/AB = MN/BC.",
                    "Donc BC = 4 fois 7,5 divisé par 3.",
                    "BC = 10 cm."
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
