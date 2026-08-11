/* =========================================================
   🦊 J'AI MIEUX.
   PARTIE 1 — CONFIGURATION + ÉPREUVES 1 À 4
   ========================================================= */


/* =========================================================
   ✏️ CONFIGURATION PERSONNELLE
   ========================================================= */

const CONFIG = {

    friendName: "Freud",

    subtitle:
        "Une petite aventure faite de curiosité, de souvenirs et de duels.",

    finalMessage: `Freud,

Joyeux anniversaire. ❤️

Je voulais te donner quelque chose qui ne soit pas simplement
un objet, mais quelque chose que tu pourrais parcourir,
découvrir et garder.

Tout ceci vient de nos livres, de nos concours,
de nos maths, de la couture, de nos petites anecdotes
et surtout de toutes ces fois où une simple phrase
pouvait devenir un duel :

« Est-ce que tu savais que… ? »

« J'ai mieux. »

Merci pour toutes ces découvertes partagées.

Continue d'apprendre, de poser des questions,
de chercher des choses improbables et surtout
de sortir tes meilleures anecdotes. 😂

Joyeux anniversaire, Freud. 🦊`
};


/* =========================================================
   💾 ÉTAT DU JEU
   ========================================================= */

const STORAGE_KEY =
    "jai-mieux-freud-v1";


const defaultState = {

    stage: 0,

    score: 0,

    completed: [],

    fragments: [],

    museum: [],

    duel: {

        round: 0,

        wins: 0

    }

};


let state =
    loadState();


/* =========================================================
   🔗 ÉLÉMENTS HTML
   ========================================================= */

const screen =
    document.querySelector("#screen");


const toast =
    document.querySelector("#toast");


/* =========================================================
   💾 CHARGEMENT DE LA SAUVEGARDE
   ========================================================= */

function loadState() {

    try {

        const saved =
            JSON.parse(
                localStorage.getItem(
                    STORAGE_KEY
                )
            );


        if (!saved) {

            return structuredClone(
                defaultState
            );

        }


        return {

            ...structuredClone(
                defaultState
            ),

            ...saved

        };

    }

    catch (error) {

        console.warn(
            "Impossible de charger la sauvegarde.",
            error
        );

        return structuredClone(
            defaultState
        );

    }

}


/* =========================================================
   💾 SAUVEGARDER
   ========================================================= */

function saveState() {

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(state)

    );

}


/* =========================================================
   🔄 RÉINITIALISER
   ========================================================= */

function resetGame() {

    localStorage.removeItem(
        STORAGE_KEY
    );


    state =
        structuredClone(
            defaultState
        );


    renderStart();

}


/* =========================================================
   💬 MESSAGE RAPIDE
   ========================================================= */

function showToast(message) {

    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    setTimeout(() => {

        toast.classList.remove(
            "show"
        );

    }, 1800);

}


/* =========================================================
   🖥️ INSÉRER DU HTML
   ========================================================= */

function setHTML(html) {

    screen.innerHTML =
        html;


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


/* =========================================================
   📊 PROGRESSION
   ========================================================= */

function getProgress() {

    return Math.min(

        100,

        Math.round(
            (state.stage / 10) * 100
        )

    );

}


/* =========================================================
   ➡️ ÉTAPE SUIVANTE
   ========================================================= */

function nextStage() {

    state.stage++;

    saveState();

    renderStage(
        state.stage
    );

}


/* =========================================================
   ✔️ TERMINER UNE ÉPREUVE
   ========================================================= */

function markCompleted(id) {

    if (
        !state.completed.includes(id)
    ) {

        state.completed.push(id);

    }


    saveState();

}


/* =========================================================
   🧩 CRÉER LES RÉPONSES
   ========================================================= */

function createAnswers(items) {

    return `

        <div class="answers">

            ${items
                .map(
                    (item, index) => `

                    <button
                        class="answer"
                        data-index="${index}"
                    >

                        <strong>
                            ${String.fromCharCode(
                                65 + index
                            )}.
                        </strong>

                        ${item.text}

                    </button>

                `
                )
                .join("")}

        </div>

        <div id="feedback"></div>

    `;

}


/* =========================================================
   🎯 GESTION DES RÉPONSES
   ========================================================= */

function bindAnswers(

    correctIndex,

    successMessage,

    callback

) {

    const buttons =
        document.querySelectorAll(
            ".answer"
        );


    buttons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                if (
                    button.disabled
                ) {

                    return;

                }


                const selected =
                    Number(
                        button.dataset.index
                    );


                /* -------------------------
                   BONNE RÉPONSE
                   ------------------------- */

                if (
                    selected ===
                    correctIndex
                ) {

                    button.classList.add(
                        "correct"
                    );


                    state.score++;


                    saveState();


                    buttons.forEach(
                        b => {

                            b.disabled =
                                true;

                        }
                    );


                    const feedback =
                        document.querySelector(
                            "#feedback"
                        );


                    feedback.innerHTML = `

                        <div class="feedback">

                            <strong>
                                ✓ Exact.
                            </strong>

                            <p>
                                ${successMessage}
                            </p>

                        </div>


                        <div class="actions">

                            <button
                                class="btn primary"
                                id="continue"
                            >

                                Continuer

                            </button>

                        </div>

                    `;


                    document
                        .querySelector(
                            "#continue"
                        )
                        .addEventListener(
                            "click",
                            callback
                        );

                }


                /* -------------------------
                   MAUVAISE RÉPONSE
                   ------------------------- */

                else {

                    button.classList.add(
                        "wrong"
                    );


                    showToast(
                        "Pas cette fois. 😏"
                    );


                    setTimeout(() => {

                        button.classList.remove(
                            "wrong"
                        );

                    }, 400);

                }

            }
        );

    });

}


/* =========================================================
   🌌 ÉCRAN D'ACCUEIL
   ========================================================= */

function renderStart() {

    document.body.style.background =
        "var(--night)";


    setHTML(`

        <div class="screen center">

            <div class="eyebrow">

                Une aventure pour
                ${CONFIG.friendName}

            </div>


            <h1>

                J'AI MIEUX.

            </h1>


            <p class="lead">

                ${CONFIG.subtitle}

            </p>


            <div class="actions">

                <button
                    class="btn primary"
                    id="start"
                >

                    COMMENCER

                </button>


                ${
                    state.stage > 0

                        ? `

                            <button
                                class="btn"
                                id="resume"
                            >

                                Reprendre
                                l'aventure

                            </button>

                        `

                        : ""
                }

            </div>


            <p class="small">

                Certaines découvertes
                commencent par une simple question.

            </p>

        </div>

    `);


    document
        .querySelector("#start")
        .addEventListener(
            "click",
            () => {

                state.stage = 1;

                saveState();

                renderStage(1);

            }
        );


    const resume =
        document.querySelector(
            "#resume"
        );


    if (resume) {

        resume.addEventListener(
            "click",
            () => {

                renderStage(
                    state.stage
                );

            }
        );

    }

}


/* =========================================================
   🎮 SYSTÈME DES ÉPREUVES
   ========================================================= */

function renderStage(stage) {

    const progress =
        getProgress();


    const progressBar = `

        <div class="progress">

            <span
                style="
                    width:${progress}%
                "
            ></span>

        </div>

    `;


    switch (stage) {

        case 1:

            stage1(
                progressBar
            );

            break;


        case 2:

            stage2(
                progressBar
            );

            break;


        case 3:

            stage3(
                progressBar
            );

            break;


        case 4:

            stage4(
                progressBar
            );

            break;


        /*
         * Les épreuves 5 à 10 seront
         * ajoutées dans la PARTIE 2.
         */

        case 5:

            stage5(
                progressBar
            );

            break;


        case 6:

            stage6(
                progressBar
            );

            break;


        case 7:

            stage7(
                progressBar
            );

            break;


        case 8:

            stage8(
                progressBar
            );

            break;


        case 9:

            stage9(
                progressBar
            );

            break;


        case 10:

            stage10();

            break;


        default:

            renderStart();

    }

}


/* =========================================================
   🗝️ ÉPREUVE 1
   LE DUEL
   ========================================================= */

function stage1(progressBar) {

    setHTML(`

        ${progressBar}

        <div class="screen center">

            <div class="eyebrow">

                Épreuve 01 ·
                Le commencement

            </div>


            <h2>

                Tout commence par une question.

            </h2>


            <div class="card">

                <p class="lead">

                    Il existe un étrange phénomène
                    qui se produit parfois entre deux amis.

                </p>


                <p>

                    Ils peuvent parler d'un livre,

                    puis passer aux mathématiques,

                    puis à la couture,

                    puis à une anecdote complètement
                    improbable...

                </p>


                <p>

                    Et soudain, sans même s'en rendre compte,

                    l'un des deux lance une phrase
                    qui ressemble dangereusement à ceci :

                </p>


                <div class="quote">

                    « Est-ce que tu savais que... ? »

                </div>


                <p>

                    L'autre pourrait simplement répondre :

                    <br><br>

                    « Non, je ne savais pas. »

                </p>


                <p class="lead">

                    Mais ce serait beaucoup trop facile.

                </p>


                <div class="quote">

                    « J'ai mieux. »

                </div>


                <p>

                    Et c'est ainsi que commence
                    notre étrange compétition.

                    <br><br>

                    Pas de trophée.

                    <br>

                    Pas de médaille.

                    <br>

                    Juste deux personnes qui essaient
                    de surprendre l'autre avec quelque chose
                    qu'elle ne savait pas encore.

                </p>


                <p>

                    Alors voici la première énigme.

                </p>


                <p class="lead">

                    <strong>

                        Que sommes-nous réellement
                        en train de faire ?

                    </strong>

                </p>


                ${createAnswers([

                    {
                        text:
                            "Avoir une conversation normale"
                    },

                    {
                        text:
                            "Nous livrer un duel d'anecdotes"
                    },

                    {
                        text:
                            "Préparer un concours"
                    },

                    {
                        text:
                            "Essayer de savoir lequel des deux sait le plus de choses"
                    }

                ])}

            </div>

        </div>

    `);


    bindAnswers(

        1,

        `

        Exact.

        <br><br>

        Ce n'est pas vraiment une compétition
        pour savoir qui est le plus intelligent.

        C'est plutôt une excuse pour continuer
        à apprendre quelque chose de nouveau
        à chaque conversation.

        <br><br>

        Et soyons honnêtes...

        <br><br>

        <strong>
            quelqu'un doit bien dire
            « J'ai mieux ». 😂
        </strong>

        `,

        () => {

            markCompleted(1);

            nextStage();

        }

    );

}


/* =========================================================
   📝 ÉPREUVE 2
   LES SOTTES GENS
   ========================================================= */

function stage2(progressBar) {

    setHTML(`

        ${progressBar}

        <div class="screen">

            <div class="eyebrow">

                Épreuve 02 ·
                Une phrase suspecte

            </div>


            <h2>

                Il y a des phrases
                qu'on ne devrait jamais
                prononcer innocemment.

            </h2>


            <div class="card">

                <p>

                    Prenons une phrase parfaitement
                    innocente.

                </p>


                <div class="quote">

                    « Les gens sont vraiment
                    impressionnants. »

                </div>


                <p>

                    Rien de suspect.

                    <br><br>

                    Maintenant, changeons légèrement
                    la phrase.

                </p>


                <div class="quote">

                    « Quelles ______ gens ! »

                </div>


                <p>

                    Et là...

                    quelque chose devient étrange.

                </p>


                <p>

                    Parce que <strong>gens</strong>
                    est un drôle de mot.

                    <br><br>

                    Il possède une petite particularité
                    grammaticale qui peut faire changer
                    l'accord de l'adjectif selon
                    l'endroit où celui-ci se trouve.

                </p>


                <p class="lead">

                    Et si tu te souviens d'une certaine
                    conversation...

                    tu sais probablement déjà
                    pourquoi cette question
                    se trouve ici. 😏

                </p>


                <p>

                    Alors, Freud...

                    complète la phrase :

                </p>


                <div class="quote">

                    « Quelles ______ gens ! »

                </div>


                ${createAnswers([

                    {
                        text:
                            "sots"
                    },

                    {
                        text:
                            "sottes"
                    },

                    {
                        text:
                            "sot"
                    },

                    {
                        text:
                            "sotte"
                    }

                ])}


            </div>

        </div>

    `);


    bindAnswers(

        1,

        `

        <strong>

            « Quelles sottes gens ! »

        </strong>

        <br><br>

        Et voilà.

        <br><br>

        C'est exactement le genre de
        petite bizarrerie du français
        qui peut transformer une phrase
        banale en anecdote.

        <br><br>

        Lorsque l'adjectif est placé
        avant <em>gens</em>, il peut prendre
        la forme féminine :

        <strong>
            de sottes gens.
        </strong>

        <br><br>

        Lorsqu'il est placé après,
        on retrouve la forme masculine :

        <strong>
            des gens sots.
        </strong>

        <br><br>

        Une règle suffisamment inutile
        pour être passionnante.

        😂

        <br><br>

        Et surtout...

        <br>

        suffisamment étrange pour que
        quelqu'un ait envie de la raconter
        à son tour.

        `,

        () => {

            markCompleted(2);

            nextStage();

        }

    );

}


/* =========================================================
   🌌 ÉPREUVE 3
   L'OR DES ÉTOILES
   ========================================================= */

function stage3(progressBar) {

    setHTML(`

        ${progressBar}

        <div class="screen">

            <div class="eyebrow">

                Épreuve 03 ·
                Une anecdote venue du ciel

            </div>


            <h2>

                J'ai mieux.

            </h2>


            <div class="card">

                <p>

                    Il y a probablement une chose
                    que nous avons comprise assez vite
                    l'un sur l'autre :

                </p>


                <div class="quote">

                    Une anecdote n'est jamais
                    vraiment terminée.

                </div>


                <p>

                    Parce qu'au moment où l'un
                    pense avoir trouvé quelque chose
                    d'intéressant...

                </p>


                <div class="quote">

                    « Est-ce que tu savais que... ? »

                </div>


                <p>

                    ...l'autre cherche déjà
                    quelque chose de plus étrange.

                </p>


                <div class="quote">

                    « J'ai mieux. »

                </div>


                <hr>


                <p>

                    Alors laisse-moi te proposer
                    quelque chose.

                </p>


                <p class="lead">

                    Regarde un objet en or.

                </p>


                <p>

                    Une bague.

                    <br>

                    Un collier.

                    <br>

                    Une pièce.

                    <br>

                    Peu importe.

                </p>


                <p>

                    On pourrait croire que son histoire
                    commence quelque part sur Terre,
                    dans une mine, sous plusieurs mètres
                    de roche.

                </p>


                <p>

                    Mais l'histoire de ses atomes
                    est beaucoup plus ancienne
                    que ça.

                </p>


                <p class="lead">

                    Beaucoup plus ancienne.

                </p>


                <p>

                    Certains éléments lourds
                    nécessaires à notre monde
                    ont été forgés dans des événements
                    cosmiques extrêmement violents.

                </p>


                <p>

                    Des étoiles.

                    <br>

                    Des explosions.

                    <br>

                    Des collisions.

                    <br>

                    Et des quantités d'énergie
                    que nous avons du mal à imaginer.

                </p>


                <p>

                    Alors voici ton problème :

                </p>


                <p class="lead">

                    <strong>

                        Si l'or n'a pas été créé
                        dans une mine terrestre...

                        où a-t-il été fabriqué ?

                    </strong>

                </p>


                <p>

                    Je vais te laisser quelques indices.

                </p>


                <div class="hint">

                    <strong>
                        Indice I
                    </strong>

                    <br><br>

                    Cherche quelque chose
                    qui existe bien avant la Terre.

                </div>


                <div class="hint">

                    <strong>
                        Indice II
                    </strong>

                    <br><br>

                    Certaines étoiles possèdent
                    un destin particulièrement violent
                    lorsqu'elles arrivent à la fin
                    de leur vie.

                </div>


                <div class="hint">

                    <strong>
                        Indice III
                    </strong>

                    <br><br>

                    Imagine deux objets stellaires
                    incroyablement denses,
                    tournant l'un autour de l'autre,
                    jusqu'à leur rencontre.

                </div>


                ${createAnswers([

                    {
                        text:
                            "Dans les océans"
                    },

                    {
                        text:
                            "À l'intérieur du Soleil"
                    },

                    {
                        text:
                            "Lors d'événements cosmiques extrêmement énergétiques"
                    },

                    {
                        text:
                            "Dans les volcans terrestres"
                    }

                ])}

            </div>

        </div>

    `);


    bindAnswers(

        2,

        `

        <strong>

            Tu viens de regarder
            un bijou autrement.

        </strong>

        <br><br>

        Des éléments lourds comme l'or
        peuvent être produits lors
        d'événements cosmiques
        extrêmement énergétiques,
        notamment lors de certaines
        fusions d'étoiles à neutrons.

        <br><br>

        Ces événements produisent
        des conditions capables de former
        des noyaux atomiques très lourds.

        <br><br>

        Et après des milliards d'années...

        <br>

        une partie de cette matière
        peut finir dans les objets
        que nous trouvons ici,
        sur Terre.

        <br><br>

        Alors la prochaine fois que tu verras
        quelque chose en or...

        <br><br>

        souviens-toi :

        <strong>

            tu regardes peut-être
            un morceau d'histoire cosmique.

        </strong>

        <br><br>

        Et maintenant que j'ai dit ça...

        <br><br>

        je sais déjà ce que tu vas répondre.

        <br>

        😂

        <br><br>

        <strong>

            « J'ai mieux. »

        </strong>

        `,

        () => {

            state.fragments.push(
                "OR"
            );


            markCompleted(3);


            saveState();


            nextStage();

        }

    );

}


/* =========================================================
   ✂️ ÉPREUVE 4
   COUTURE × MATHS
   ========================================================= */

function stage4(progressBar) {

    setHTML(`

        ${progressBar}

        <div class="screen">

            <div class="eyebrow">

                Épreuve 04 ·
                Couture × Mathématiques

            </div>


            <h2>

                Un patron peut mentir.

            </h2>


            <div class="paper">

                <p>

                    Oui.

                    <br><br>

                    Enfin...

                    pas vraiment.

                </p>


                <p>

                    Mais il suffit parfois
                    d'oublier un petit détail
                    pour qu'un morceau de tissu
                    décide soudainement de ne plus
                    correspondre à ce qu'on avait prévu.

                </p>


                <p class="lead">

                    Et c'est là que les maths
                    viennent discrètement
                    mettre leur nez dans la couture.

                </p>


                <hr>


                <p>

                    Imagine que tu dessines
                    la moitié d'une pièce de patron.

                </p>


                <p>

                    Cette moitié mesure exactement :

                </p>


                <div class="measurement">

                    18 cm

                </div>


                <p>

                    Le patron est parfaitement symétrique.

                    <br><br>

                    Donc, première question :

                    combien mesure la pièce
                    <strong>avant</strong> d'ajouter
                    les marges ?

                </p>


                <p>

                    Facile.

                    <br>

                    Enfin...

                    normalement. 😏

                </p>


                <p>

                    Mais maintenant, on ajoute
                    une marge de couture de
                    <strong>1 cm de chaque côté</strong>.

                </p>


                <p class="lead">

                    Et voilà le piège.

                </p>


                <div class="hint">

                    <strong>
                        Indice I
                    </strong>

                    <br><br>

                    Commence par réfléchir
                    à la largeur totale
                    de la pièce.

                </div>


                <div class="hint">

                    <strong>
                        Indice II
                    </strong>

                    <br><br>

                    La moitié mesure 18 cm.

                    <br>

                    Une pièce symétrique possède
                    donc deux moitiés identiques.

                </div>


                <div class="hint">

                    <strong>
                        Indice III
                    </strong>

                    <br><br>

                    N'oublie pas que la marge
                    est ajoutée des deux côtés.

                </div>


                <p class="lead">

                    Alors...

                    <br><br>

                    quelle est la largeur totale
                    de notre pièce avec les marges ?

                </p>


                ${createAnswers([

                    {
                        text:
                            "34 cm"
                    },

                    {
                        text:
                            "36 cm"
                    },

                    {
                        text:
                            "38 cm"
                    },

                    {
                        text:
                            "40 cm"
                    }

                ])}

            </div>

        </div>

    `);


    bindAnswers(

        2,

        `

        <strong>

            38 cm.

        </strong>

        <br><br>

        La pièce possède deux moitiés
        de 18 cm :

        <br><br>

        18 + 18 = 36 cm

        <br><br>

        Puis on ajoute 1 cm de marge
        de chaque côté :

        <br><br>

        36 + 1 + 1 = 38 cm

        <br><br>

        Et voilà comment un petit morceau
        de tissu peut tranquillement
        devenir un problème de maths.

        😂

        <br><br>

        Finalement...

        <strong>

            les maths étaient peut-être
            cachées dans la couture depuis
            le début.

        </strong>

        `,

        () => {

            state.fragments.push(
                "38"
            );


            markCompleted(4);


            saveState();


            nextStage();

        }

    );

}


/* =========================================================
   ⛔ FIN DE LA PARTIE 1
   ========================================================= */
   /* =========================================================
   🦊 J'AI MIEUX.
   PARTIE 2 — ÉPREUVES 5 À 10 + FIN
   ========================================================= */


/* =========================================================
   🇭🇹 ÉPREUVE 5
   VUVUZELA
   ========================================================= */

function stage5(progressBar) {

    setHTML(`

        ${progressBar}

        <div class="screen">

            <div class="eyebrow">

                Épreuve 05 ·
                Une archive très bruyante

            </div>


            <h2>

                Certaines archives
                devraient rester silencieuses.

            </h2>


            <div class="card">

                <p>

                    Il existe des souvenirs
                    qui restent en mémoire
                    pour une raison très précise.

                </p>


                <p>

                    Parfois parce qu'ils sont
                    particulièrement importants.

                </p>


                <p>

                    Parfois parce qu'ils sont
                    particulièrement beaux.

                </p>


                <p class="lead">

                    Et parfois...

                    <br>

                    parce qu'ils étaient
                    <strong>beaucoup trop bruyants.</strong>

                    😂

                </p>


                <hr>


                <p>

                    Retour en arrière.

                </p>


                <p>

                    Un grand événement sportif.

                    <br>

                    Des rues remplies de monde.

                    <br>

                    Une ambiance incroyable.

                    <br>

                    Et un bruit continu
                    qui semblait venir
                    de partout à la fois.

                </p>


                <p>

                    À cette époque,
                    beaucoup de personnes
                    possédaient le même objet.

                </p>


                <p>

                    Et moi, comme probablement
                    beaucoup d'autres personnes,
                    je pensais connaître
                    son nom.

                </p>


                <div class="quote">

                    « Une trompette. »

                </div>


                <p>

                    Jusqu'à ce qu'une certaine personne
                    décide de m'arrêter pour m'apprendre
                    que...

                    <br><br>

                    <strong>

                        non.

                    </strong>

                </p>


                <p>

                    Ce n'était pas simplement
                    une trompette.

                </p>


                <p class="lead">

                    C'était autre chose.

                </p>


                <div class="hint">

                    <strong>
                        Indice I
                    </strong>

                    <br><br>

                    Son nom commence par
                    la lettre V.

                </div>


                <div class="hint">

                    <strong>
                        Indice II
                    </strong>

                    <br><br>

                    Elle est devenue célèbre
                    dans les stades pendant
                    la Coupe du Monde 2010.

                </div>


                <div class="hint">

                    <strong>
                        Indice III
                    </strong>

                    <br><br>

                    Elle est connue pour produire
                    un son très puissant et continu.

                </div>


                <p class="lead">

                    Alors, Freud...

                    <br><br>

                    retrouve le nom de cet objet
                    qui a réussi à transformer
                    des stades entiers en gigantesques
                    ruches sonores.

                </p>


                ${createAnswers([

                    {
                        text:
                            "Didgeridoo"
                    },

                    {
                        text:
                            "Vuvuzela"
                    },

                    {
                        text:
                            "Cornemuse"
                    },

                    {
                        text:
                            "Sifflet de stade"
                    }

                ])}

            </div>

        </div>

    `);


    bindAnswers(

        1,

        `

        <strong>

            VUVUZELA.

        </strong>

        <br><br>

        Archive restaurée.

        😂

        <br><br>

        Et quelque part dans cette histoire,
        il y a une personne qui, au milieu
        de tout ce vacarme, a quand même
        trouvé le temps de m'apprendre
        le vrai nom de cet objet.

        <br><br>

        Ce n'est peut-être pas l'anecdote
        la plus importante du monde.

        <br>

        Mais c'est exactement le genre
        de petite information complètement
        improbable qui finit par rester.

        <br><br>

        Et finalement...

        <strong>

        c'est peut-être ça qui rend
        certaines conversations mémorables.

        </strong>

        `,

        () => {

            state.fragments.push(
                "08"
            );


            markCompleted(5);


            saveState();


            setHTML(`

                <div class="screen center">

                    <div class="eyebrow">

                        Archive restaurée

                    </div>


                    <div class="fox">

                        📯

                    </div>


                    <h2>

                        VUVUZELA

                    </h2>


                    <p class="lead">

                        Une anecdote retrouvée.

                        <br><br>

                        Un souvenir conservé.

                        <br><br>

                        Et probablement
                        beaucoup trop de décibels.

                        😂

                    </p>


                    <div class="fragment">

                        Fragment obtenu · 08

                    </div>


                    <div class="actions">

                        <button
                            class="btn primary"
                            id="continue"
                        >

                            Continuer

                        </button>

                    </div>

                </div>

            `);


            document
                .querySelector(
                    "#continue"
                )
                .addEventListener(
                    "click",
                    nextStage
                );

        }

    );

}


/* =========================================================
   🏛️ ÉPREUVE 6
   MUSÉE DES IMPOSSIBLES
   ========================================================= */
   
   state.museum = []

function stage6(progressBar) {

    /*
     * Compatibilité avec les anciennes sauvegardes.
     *
     * Anciennes salles :
     * life   → ocean
     * vision → sky
     */

    state.museum = state.museum.map(id => {

        if (id === "life") {
            return "ocean";
        }

        if (id === "vision") {
            return "sky";
        }

        return id;

    });


    /*
     * On supprime les éventuels doublons.
     */

    state.museum = [
        ...new Set(state.museum)
    ];


    /*
     * On sauvegarde la progression
     * après conversion éventuelle.
     */

    saveState();


    const visited = state.museum;


    const doors = [

        {
            id: "past",

            title:
                "👞 SALLE DU PASSÉ",

            description:
                "Une mode qui n'était vraiment pas réservée aux femmes."

        },


        {
            id: "ocean",

            title:
                "🐙 SALLE DES PROFONDEURS",

            description:
                "Un animal avec trois cœurs et du sang bleu."

        },


        {
            id: "sky",

            title:
                "⚡ SALLE DU CIEL",

            description:
                "Quelque chose sur Terre peut dépasser la température de la surface du Soleil."

        }

    ];


    if (visited.length < 3) {

        setHTML(`

            ${progressBar}

            <div class="screen">

                <div class="eyebrow">

                    Épreuve 06 ·
                    Le Musée des Impossibles

                </div>


                <h2>

                    Bienvenue au musée.

                </h2>


                <p class="lead">

                    Ici, on ne te demande pas
                    de connaître les bonnes réponses.

                </p>


                <p>

                    On va simplement ouvrir
                    trois portes.

                </p>


                <p>

                    Derrière chacune d'elles
                    se trouve une chose parfaitement
                    réelle qui ressemble pourtant
                    à une invention.

                </p>


                <div class="quote">

                    Trois portes.
                    <br>
                    Trois histoires.
                    <br>
                    Zéro obligation de me croire
                    immédiatement. 😂

                </div>


                <p>

                    Visite-les dans l'ordre
                    que tu veux.

                </p>


                <div class="choice-grid">

                    ${doors
                        .map(
                            door => `

                            <button
                                class="
                                    choice
                                    ${
                                        visited.includes(
                                            door.id
                                        )
                                            ? "done"
                                            : ""
                                    }
                                "

                                data-door="${door.id}"

                                ${
                                    visited.includes(
                                        door.id
                                    )
                                        ? "disabled"
                                        : ""
                                }
                            >

                                <strong>

                                    ${door.title}

                                </strong>

                                <br><br>

                                <span class="small">

                                    ${door.description}

                                </span>

                            </button>

                        `
                        )
                        .join("")}

                </div>


                <div class="actions">

                    <span class="small">

                        ${visited.length}/3
                        salles découvertes

                    </span>

                </div>

            </div>

        `);


        document
            .querySelectorAll(".choice")
            .forEach(button => {

                button.addEventListener(
                    "click",
                    () => {

                        museumStory(
                            button.dataset.door
                        );

                    }
                );

            });

    }

    else {

        markCompleted(6);

        saveState();


        setHTML(`

            <div class="screen center">

                <div class="eyebrow">

                    Musée complété

                </div>


                <div class="fox">

                    🏛️

                </div>


                <h2>

                    Trois portes ouvertes.

                </h2>


                <p class="lead">

                    Et trois rappels que
                    la réalité n'a parfois
                    aucun besoin d'être inventée
                    pour être complètement folle.

                </p>


                <div class="quote">

                    Le monde est déjà
                    suffisamment étrange. 😂

                </div>


                <p>

                    Tu peux maintenant quitter
                    le musée.

                </p>


                <div class="actions">

                    <button
                        class="btn primary"
                        id="openMuseum"
                    >

                        Continuer

                    </button>

                </div>

            </div>

        `);


        document
            .querySelector("#openMuseum")
            .addEventListener(
                "click",
                nextStage
            );

    }

}


/* =========================================================
   🏛️ HISTOIRES DU MUSÉE
   ========================================================= */

function museumStory(door) {

    const stories = {


        /* -------------------------------------------------
           👞 SALLE DU PASSÉ
           ------------------------------------------------- */

        past: {

            title:
                "👞 Les talons",

            content: `

                <p>

                    Aujourd'hui, si on imagine
                    une paire de talons, on pense
                    probablement à la mode féminine.

                </p>


                <p>

                    Mais l'histoire a décidé
                    de compliquer un peu les choses.

                </p>


                <p>

                    Les talons ont également été
                    portés par des hommes,
                    notamment dans les cours
                    européennes.

                </p>


                <p class="lead">

                    À certaines époques,
                    les talons pouvaient même
                    être un symbole de statut social.

                </p>


                <p>

                    Autrement dit :

                </p>


                <div class="quote">

                    La chaussure que l'on associe
                    aujourd'hui à un univers très
                    particulier a eu une histoire
                    beaucoup plus surprenante.

                </div>


                <p>

                    La mode adore apparemment
                    changer les règles sans
                    prévenir personne.

                    😂

                </p>

            `

        },


        /* -------------------------------------------------
           🐙 SALLE DES PROFONDEURS
           ------------------------------------------------- */

        ocean: {

            title:
                "🐙 Le poulpe",

            content: `

                <p>

                    Maintenant, descendons
                    sous la surface.

                </p>


                <p>

                    Là-bas vit une créature
                    qui semble avoir été conçue
                    par quelqu'un qui avait
                    beaucoup trop d'imagination.

                </p>


                <p class="lead">

                    Le poulpe possède
                    trois cœurs.

                </p>


                <p>

                    Deux cœurs envoient
                    principalement le sang
                    vers les branchies.

                    <br><br>

                    Le troisième fait circuler
                    le sang dans le reste
                    du corps.

                </p>


                <p>

                    Et ce n'est pas terminé.

                </p>


                <p class="lead">

                    Son sang est bleu.

                </p>


                <p>

                    Cette couleur est liée
                    à l'hémocyanine, une protéine
                    contenant du cuivre qui participe
                    au transport de l'oxygène.

                </p>


                <div class="quote">

                    Trois cœurs.
                    <br>
                    Du sang bleu.
                    <br>
                    Et pourtant, parfaitement réel.

                </div>


                <p>

                    Le musée commence déjà
                    à devenir légèrement suspect.

                    😂

                </p>

            `

        },


        /* -------------------------------------------------
           ⚡ SALLE DU CIEL
           ------------------------------------------------- */

        sky: {

            title:
                "⚡ La foudre",

            content: `

                <p>

                    Pour la dernière salle,
                    lève simplement les yeux.

                </p>


                <p>

                    Un éclair semble être
                    un flash gigantesque
                    qui traverse le ciel.

                </p>


                <p>

                    Et pourtant, pendant un
                    instant extrêmement bref,
                    le canal de la foudre devient
                    incroyablement chaud.

                </p>


                <p class="lead">

                    La foudre peut atteindre
                    environ 30 000 °C.

                </p>


                <p>

                    À titre de comparaison,
                    la surface du Soleil est
                    autour de 5 500 °C.

                </p>


                <div class="quote">

                    Oui.

                    <br><br>

                    Un éclair peut donc atteindre
                    une température plusieurs fois
                    supérieure à celle de la surface
                    du Soleil.

                </div>


                <p>

                    Après ça, difficile de regarder
                    un orage exactement de la même
                    manière.

                    😂

                </p>

            `

        }

    };


    const data = stories[door];


    /*
     * Sécurité :
     * si une ancienne donnée ou une valeur
     * inattendue arrive ici, on évite que
     * toute l'épreuve plante.
     */

    if (!data) {

        console.error(
            "Salle du musée inconnue :",
            door
        );

        stage6(

            `<div class="progress">

                <span
                    style="
                        width:${getProgress()}%
                    "
                ></span>

            </div>`

        );

        return;

    }


    setHTML(`

        <div class="screen">

            <div class="eyebrow">

                Musée des Impossibles

            </div>


            <h2>

                ${data.title}

            </h2>


            <div class="card">

                ${data.content}

            </div>


            <div class="actions">

                <button
                    class="btn primary"
                    id="closeStory"
                >

                    Retour au musée

                </button>

            </div>

        </div>

    `);


    document
        .querySelector("#closeStory")
        .addEventListener(
            "click",
            () => {

                /*
                 * On évite d'ajouter deux fois
                 * la même salle.
                 */

                if (
                    !state.museum.includes(door)
                ) {

                    state.museum.push(
                        door
                    );

                }


                saveState();


                stage6(

                    `<div class="progress">

                        <span
                            style="
                                width:${getProgress()}%
                            "
                        ></span>

                    </div>`

                );

            }
        );

}


/* =========================================================
   📚 ÉPREUVE 7
   BIBLIOTHÈQUE
   ========================================================= */

function stage7(progressBar) {

    setHTML(`

        ${progressBar}

        <div class="screen">

            <div class="eyebrow">

                Épreuve 07 ·
                Le renard

            </div>


            <div class="paper">

                <div class="fox">

                    🦊

                </div>


                <h2>

                    Le renard ne pose pas
                    de question.

                </h2>


                <p>

                    Il paraît qu'il existe
                    une chose étrange dans
                    les relations humaines.

                </p>


                <p>

                    Au début, deux personnes
                    ne sont que deux personnes.

                </p>


                <p>

                    Elles ne connaissent pas
                    encore leurs habitudes.

                    <br><br>

                    Elles ne savent pas encore
                    quelles anecdotes feront rire
                    l'autre.

                    <br><br>

                    Elles ne savent pas encore
                    quels sujets peuvent occuper
                    une conversation pendant
                    des heures.

                </p>


                <p>

                    Puis, petit à petit,
                    les choses changent.

                </p>


                <p>

                    On commence à reconnaître
                    certaines phrases.

                </p>


                <div class="quote">

                    « Est-ce que tu savais que... ? »

                </div>


                <p>

                    On commence à anticiper
                    la réponse.

                </p>


                <div class="quote">

                    « J'ai mieux. »

                </div>


                <p>

                    On partage un livre.

                    <br>

                    Une idée.

                    <br>

                    Une découverte.

                    <br>

                    Une anecdote complètement
                    inutile mais beaucoup trop
                    intéressante pour ne pas être
                    racontée.

                </p>


                <p>

                    Et un jour, on réalise
                    quelque chose.

                </p>


                <p class="lead">

                    <strong>

                    On ne fait plus seulement
                    connaissance.

                    </strong>

                </p>


                <p class="lead">

                    On a créé un lien.

                </p>


                <hr>


                <p>

                    C'est peut-être cela
                    que le renard essayait
                    d'expliquer.

                </p>


                <p>

                    Un lien n'apparaît pas
                    en une seconde.

                </p>


                <p>

                    Il se construit avec
                    les petits moments.

                </p>


                <p>

                    Une conversation.

                    <br>

                    Puis une autre.

                    <br>

                    Puis encore une autre.

                </p>


                <p>

                    Et parfois...

                    <br>

                    une quantité franchement
                    déraisonnable d'anecdotes
                    de culture générale.

                    😂

                </p>


                <div class="quote">

                    Alors peut-être que
                    certaines histoires
                    méritent simplement
                    d'être vécues.

                </div>


                <p class="small">

                    Il n'y a pas de réponse
                    correcte à cette épreuve.

                    <br><br>

                    Tu peux simplement
                    continuer.

                </p>


                <div class="actions">

                    <button
                        class="btn primary"
                        id="continue"
                    >

                        Continuer

                    </button>

                </div>

            </div>

        </div>

    `);


    document
        .querySelector(
            "#continue"
        )
        .addEventListener(
            "click",
            () => {

                state.fragments.push(
                    "LIEN"
                );


                markCompleted(7);


                saveState();


                nextStage();

            }
        );

}


/* =========================================================
   🦊 ÉPREUVE 8
   CE QUI RESTE
   ========================================================= */

function stage8(progressBar) {

    const fragments =
        state.fragments || [];


    setHTML(`

        ${progressBar}

        <div class="screen">

            <div class="eyebrow">

                Épreuve 08 ·
                Ce qui était caché

            </div>


            <h2>

                Tu pensais que
                les fragments étaient
                des récompenses ?

            </h2>


            <div class="card">

                <p>

                    Depuis le début,
                    chaque épreuve t'a donné
                    quelque chose.

                </p>


                <p>

                    Un mot.

                    <br>

                    Un nombre.

                    <br>

                    Une idée.

                    <br>

                    Une petite chose qui,
                    prise toute seule,
                    ne semble pas avoir beaucoup
                    de sens.

                </p>


                <p>

                    Et pourtant...

                </p>


                <div class="fragment-container">

                    ${
                        fragments.length
                            ? fragments
                                .map(
                                    fragment => `

                                    <div
                                        class="fragment"
                                    >

                                        ${escapeHTML(
                                            String(
                                                fragment
                                            )
                                        )}

                                    </div>

                                `
                                )
                                .join("")
                            :
                                `

                                <div
                                    class="fragment"
                                >

                                    Aucun fragment

                                </div>

                                `
                    }

                </div>


                <p class="lead">

                    Ils ne sont pas là
                    par hasard.

                </p>


                <hr>


                <p>

                    Mais voici le problème :

                </p>


                <p>

                    Un fragment n'est pas
                    forcément fait pour être
                    lu tout seul.

                </p>


                <p>

                    Il faut parfois savoir
                    <strong>
                        les regarder ensemble.
                    </strong>

                </p>


                <div class="hint">

                    <strong>
                        Indice I
                    </strong>

                    <br><br>

                    Ne cherche pas encore
                    une phrase complète.

                </div>


                <div class="hint">

                    <strong>
                        Indice II
                    </strong>

                    <br><br>

                    Certains fragments
                    sont des mots.

                    <br>

                    D'autres sont des nombres.

                </div>


                <div class="hint">

                    <strong>
                        Indice III
                    </strong>

                    <br><br>

                    Et si le but n'était pas
                    de comprendre chaque fragment...

                    <br><br>

                    mais de comprendre
                    pourquoi ils ont été
                    conservés ?

                </div>


                <p class="lead">

                    Alors ne cherche pas
                    la réponse tout de suite.

                </p>


                <p>

                    Le prochain duel
                    te donnera peut-être
                    la dernière pièce.

                </p>


                <div class="actions">

                    <button
                        class="btn primary"
                        id="continue"
                    >

                        Continuer

                    </button>

                </div>

            </div>

        </div>

    `);


    document
        .querySelector(
            "#continue"
        )
        .addEventListener(
            "click",
            () => {

                markCompleted(8);

                saveState();

                nextStage();

            }
        );

}


/* =========================================================
   ⚔️ ÉPREUVE 09
   LE GRAND DUEL
   ========================================================= */

    function stage9(progressBar) {

    console.log("STAGE 9 APPELÉ");
    console.log("state.stage =", state.stage);
    console.log("state.duel =", state.duel);


    /*
     * RESET DE SÉCURITÉ
     *
     * L'ancienne sauvegarde contient déjà
     * un duel terminé :
     *
     * round: 5
     * wins: 5
     *
     * On repart donc à zéro.
     */

    if (
        !state.duel ||
        state.duel.round >= 5
    ) {

        state.duel = {

            round: 0,

            wins: 0

        };

        saveState();

    }


    const round =
        state.duel.round;


    if (round >= 5) {

        duelEnd();

        return;

    }


    const questions = [

        /* -------------------------------------------------
           🥇 MANCHE I
           ------------------------------------------------- */

        {
    title:
        "Manche I · Le lac qui pétrifie",

    question:

        `

        Commençons doucement.

        <br><br>

        Enfin...

        <br>

        <em>
            « Doucement » est peut-être
            un mot un peu généreux.
        </em>

        😂

        <br><br>

        Il existe en Tanzanie un lac
        dont le nom est devenu célèbre
        pour une raison assez étrange :

        <br><br>

        <strong>

            le lac Natron.

        </strong>

        <br><br>

        Son eau est extrêmement alcaline
        et possède des propriétés
        particulières.

        <br><br>

        Lorsqu'un animal meurt dans ses eaux,
        les conditions chimiques peuvent
        favoriser une conservation
        particulièrement spectaculaire
        de sa dépouille.

        <br><br>

        À tel point que certaines images
        donnent l'impression que les animaux
        ont été...

        <br><br>

        <div class="quote">

            transformés en pierre.

        </div>

        <br>

        Alors, première manche :

        <br><br>

        <strong>

            Est-ce que tu connaissais déjà
            cette anecdote ?

        </strong>

        `,

    answers: [

        "Oui, je la connaissais déjà",

        "Non, je ne la connaissais pas"

    ],

    correct: 0

},


        /* -------------------------------------------------
           🥈 MANCHE II
           ------------------------------------------------- */

        {

            title:
                "Manche II · Le petit détail",

            question:

                `

                Certaines personnes remarquent
                des choses minuscules.

                <br><br>

                D'autres les remarquent...
                et décident ensuite de t'apprendre
                leur nom scientifique.

                😂

                <br><br>

                Entre ton nez et ta lèvre supérieure,
                il existe un petit sillon vertical.

                <br><br>

                Tu le connais probablement
                depuis toujours sans jamais
                avoir eu besoin de lui donner
                un nom.

                <br><br>

                <strong>

                    Quel est son nom ?

                </strong>

                `,

            answers: [

                "Le philtrum",

                "Le hallux",

                "Le frenulum",

                "Le tragus"

            ],

            correct: 0

        },


        /* -------------------------------------------------
           🥉 MANCHE III
           ------------------------------------------------- */

        {

            title:
                "Manche III · Les cellules de Sertoli",

            question:

                `

                Bon.

                <br><br>

                Là, on entre dans la catégorie
                des mots que personne ne sort
                spontanément pendant une conversation.

                😂

                <br><br>

                Les cellules de Sertoli se trouvent
                dans les testicules et jouent
                notamment un rôle de soutien
                dans le développement des cellules
                germinales au cours de la
                spermatogenèse.

                <br><br>

                Mais si je te demandais
                leur fonction générale...

                <br><br>

                <strong>

                    laquelle serait la meilleure
                    description ?

                </strong>

                `,

            answers: [
    "Elles soutiennent et accompagnent le développement des cellules germinales",

                "Elles produisent directement les globules rouges",

                "Elles contrôlent uniquement la couleur des yeux",

                "Elles constituent les os du bassin"

            ],

            correct: 0

        },


        /* -------------------------------------------------
           🏅 MANCHE IV
           ------------------------------------------------- */

        {

            title:
                "Manche IV · Le mot bizarre",

            question:

                `

                Il y a des mots scientifiques
                qui donnent l'impression d'avoir
                été inventés uniquement pour
                compliquer les choses.

                <br><br>

                En voici un :

                <div class="quote">

                    HALLUX

                </div>

                <br>

                Tu l'as probablement utilisé
                des milliers de fois...

                <br><br>

                sans jamais utiliser ce mot.

                😂

                <br><br>

                Alors, qu'est-ce que désigne
                le hallux ?

                `,

            answers: [

                "Le gros orteil",

                "Le petit doigt",

                "Le talon",

                "La rotule"

            ],

            correct: 0

        },


        /* -------------------------------------------------
           🏆 MANCHE V
           ------------------------------------------------- */

        {

            title:
                "Manche V · Le dernier détail",

            question:

                `

                Dernière manche.

                <br><br>

                Et celle-ci est probablement
                la plus étrange du lot.

                <br><br>

                Imagine quelqu'un qui possède
                une quantité de poils
                anormalement importante
                sur certaines parties du corps.

                <br><br>

                Ce phénomène porte un nom
                médical précis.

                <br><br>

                <strong>

                    Lequel ?

                </strong>

                `,

            answers: [

                "Hypertrichose",

                "Hypothermie",

                "Hyperglycémie",

                "Hémophilie"

            ],

            correct: 0

        }

    ][round];


    setHTML(`

        ${progressBar}


        <div class="screen">

            <div class="eyebrow">

                Épreuve 09 ·
                Grand duel

            </div>


            <h2>

                ${questions.title}

            </h2>


            <div class="duel-intro">

                <span>

                    ${state.duel.wins}

                    victoire${
                        state.duel.wins > 1
                            ? "s"
                            : ""
                    }

                </span>

                <span>

                    Manche
                    ${round + 1}/5

                </span>

            </div>


            <div class="card">

                <p class="lead">

                    ${questions.question}

                </p>


                ${createAnswers(

                    questions.answers.map(
                        text => ({
                            text
                        })
                    )

                )}

            </div>


            <p class="small center">

                Quatre victoires
                et le duel est à toi.

            </p>

        </div>

    `);


    bindAnswers(

        questions.correct,

        `

        <strong>

            Exact.

        </strong>

        <br><br>

        Une de plus.

        `,

        () => {

            state.duel.wins++;

            state.duel.round++;

            saveState();


            if (
                state.duel.round >= 5
            ) {

                duelEnd();

            }

            else {

                stage9(

                    `<div class="progress">

                        <span
                            style="
                                width:${getProgress()}%
                            "
                        ></span>

                    </div>`

                );

            }

        }

    );

}


/* =========================================================
   🏆 FIN DU GRAND DUEL
   ========================================================= */

function duelEnd() {

    if (
        state.duel.wins >= 4
    ) {

        markCompleted(9);


        /*
         * Évite d'ajouter le fragment
         * plusieurs fois si la page est
         * rechargée.
         */

        if (
            !state.fragments.includes(
                "J'AI MIEUX"
            )
        ) {

            state.fragments.push(
                "J'AI MIEUX"
            );

        }


        saveState();


        setHTML(`

            <div class="screen center">

                <div class="eyebrow">

                    Duel terminé

                </div>


                <div class="duel-result">

                    ⚔️

                </div>


                <h2>

                    Bon...

                </h2>


                <p class="lead">

                    Je crois que cette fois,
                    tu as vraiment mérité
                    la victoire.

                </p>


                <div class="quote">

                    4 victoires sur 5.

                </div>


                <p>

                    Mais le plus drôle,
                    c'est que certaines de ces
                    choses n'auraient probablement
                    jamais trouvé leur place ici
                    si elles n'avaient pas été
                    apprises au fil de nos
                    conversations.

                </p>


                <p class="lead">

                    Certaines anecdotes
                    restent parce qu'elles
                    viennent de quelqu'un.

                </p>


                <div class="quote">

                    Le philtrum.
                    <br>
                    Le hallux.
                    <br>
                    Les cellules de Sertoli.
                    <br>
                    Hypertrichose.

                </div>


                <p>

                    Franchement...

                    <br><br>

                    qui aurait imaginé qu'autant
                    de mots improbables finiraient
                    un jour dans un seul duel ?

                    😂

                </p>


                <p>

                    Et pourtant,
                    il reste encore une porte.

                </p>


                <div class="fragment">

                    Fragment obtenu ·
                    J'AI MIEUX

                </div>


                <div class="actions">

                    <button
                        class="btn primary"
                        id="final"
                    >

                        Dernière porte

                    </button>

                </div>

            </div>

        `);


        document
            .querySelector(
                "#final"
            )
            .addEventListener(
                "click",
                () => {

                    state.stage = 10;

                    saveState();

                    renderStage(10);

                }
            );

    }

    else {

        setHTML(`

            <div class="screen center">

                <div class="eyebrow">

                    Duel terminé

                </div>


                <h2>

                    Trois victoires.

                </h2>


                <p class="lead">

                    Pas mal.

                    <br><br>

                    Mais pas encore assez
                    pour prendre le titre.

                </p>


                <div class="quote">

                    Je garde encore
                    une petite longueur d'avance.

                    😂

                </div>


                <p>

                    Mais tu connais maintenant
                    le principe.

                </p>


                <p>

                    Une dernière tentative ?

                </p>


                <div class="actions">

                    <button
                        class="btn primary"
                        id="retry"
                    >

                        Rejouer

                    </button>

                </div>

            </div>

        `);


        document
            .querySelector(
                "#retry"
            )
            .addEventListener(
                "click",
                () => {

                    state.duel = {

                        round: 0,

                        wins: 0

                    };


                    saveState();


                    stage9(

                        `<div class="progress">

                            <span
                                style="
                                    width:${getProgress()}%
                                "
                            ></span>

                        </div>`

                    );

                }
            );

    }

}


/* =========================================================
   🎂 ÉPREUVE 10
   LA DERNIÈRE PORTE
   ========================================================= */

function stage10() {

    setHTML(`

        <div class="screen">

            <div class="final">

                <div class="eyebrow">

                    La dernière porte

                </div>


                <div class="fox">

                    🦊

                </div>


                <h2>

                    Alors...

                    <br>

                    tu es arrivée jusqu'ici.

                </h2>


                <p class="lead">

                    Je crois qu'il est temps
                    de te révéler quelque chose.

                </p>


                <div class="card">

                    <p>

                        Toutes ces épreuves
                        auraient pu être
                        de simples énigmes.

                    </p>


                    <p>

                        J'aurais pu simplement
                        te poser dix questions,
                        compter tes bonnes réponses
                        et déclarer un vainqueur.

                    </p>


                    <p>

                        Mais ce n'était pas vraiment
                        le but.

                    </p>


                    <p>

                        Parce que chacune de ces
                        petites choses me rappelait
                        quelque chose.

                    </p>


                    <p>

                        Une phrase.

                        <br>

                        Une anecdote.

                        <br>

                        Un livre.

                        <br>

                        Une découverte.

                        <br>

                        Un fou rire.

                        <br>

                        Une conversation qui devait
                        durer cinq minutes et qui,
                        d'une manière ou d'une autre,
                        trouvait toujours le moyen
                        de durer beaucoup plus longtemps.

                    </p>


                    <p>

                        Et puis il y avait nos fameux
                        duels.

                    </p>


                    <div class="quote">

                        « Est-ce que tu savais que... ? »

                        <br><br>

                        « J'ai mieux. »

                    </div>


                    <p>

                        Au fond, je crois que c'est
                        ça que je voulais conserver.

                    </p>


                    <p class="lead">

                        Pas seulement les choses
                        qu'on a apprises.

                    </p>


                    <p class="lead">

                        Mais le fait de les avoir
                        apprises ensemble.

                    </p>


                    <hr>


                    <h3>
    À Freud
</h3>


<div class="final-message">

    <p>

        Joyeux anniversaire ! 🎂

    </p>


    <p>

        Aujourd'hui, c'est ta journée,
        alors surtout...

        <br><br>

        <strong>
            profite-en pleinement.
        </strong>

    </p>


    <p>

        Profite des personnes qui t'entourent,
        des petits moments qui font sourire,
        des fous rires, des discussions,
        des surprises et de tout ce qui pourra
        rendre cette journée un peu plus belle.

    </p>


    <p>

        Je te souhaite sincèrement
        une nouvelle année remplie
        de belles découvertes,
        de réussite dans ce que tu entreprendras,
        de bonheur et surtout de beaucoup
        de moments dont tu seras heureuse
        de te souvenir.

    </p>


    <p>

        Et j'espère qu'au milieu de toutes
        ces nouvelles choses à découvrir,
        il y aura encore plein de conversations
        complètement improbables...

    </p>


    <div class="quote">

        « Est-ce que tu savais que... ? »

        <br><br>

        « J'ai mieux. » 😂

    </div>


    <p>

        Merci pour toutes ces discussions,
        toutes ces petites anecdotes,
        et tous ces moments où, sans vraiment
        le prévoir, on finit par apprendre
        quelque chose ensemble.

    </p>


    <p class="lead">

        Alors aujourd'hui,
        pas d'énigme,
        pas de duel,
        pas de bonne ou mauvaise réponse.

    </p>


    <p class="lead">

        Juste une chose à te dire :

        <br><br>

        <strong>
            profite de ta journée, Freud.
        </strong>

    </p>


    <p>

        Et pour le reste...

        <br><br>

        on se retrouvera probablement
        pour une prochaine anecdote.

        😏

    </p>

</div>
 <div class="actions">
   <button class="btn" id="restart">Relancer l'aventure</button>

    `);


    document
        .querySelector(
            "#restart"
        )
        .addEventListener(
            "click",
            resetGame
        );

}

/* =========================================================
   🛡️ PROTECTION DU MESSAGE FINAL
   ========================================================= */

function escapeHTML(text) {

    return text.replace(

        /[&<>"']/g,

        character => ({

            "&":
                "&amp;",

            "<":
                "&lt;",

            ">":
                "&gt;",

            '"':
                "&quot;",

            "'":
                "&#039;"

        }[character])

    );

}


/* =========================================================
   🌟 CRÉATION DES ÉTOILES
   ========================================================= */

function createStars() {

    const container =
        document.querySelector(
            "#stars"
        );


    /*
     * Si #stars n'existe pas dans index.html,
     * on ne fait simplement rien.
     */

    if (!container) {

        return;

    }


    for (
        let i = 0;
        i < 42;
        i++
    ) {

        const star =
            document.createElement(
                "span"
            );


        star.className =
            "star";


        star.style.left =
            Math.random() * 100 + "%";


        star.style.top =
            Math.random() * 100 + "%";


        star.style.animationDelay =
            Math.random() * 3 + "s";


        container.appendChild(
            star
        );

    }

}


/* =========================================================
   🚀 DÉMARRAGE DU SITE
   ========================================================= */

/*
 * Création des étoiles
 */

createStars();


/*
 * Affichage de l'écran d'accueil
 */

renderStart();


/* =========================================================
   🏁 FIN DU SCRIPT
   ========================================================= */