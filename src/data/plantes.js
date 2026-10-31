// Fiches plantes (vertus médicinales, vertus spirituelles, usage ou entretien)
// tipLabel 'Usage' = plante qui se consomme, 'Entretien' = plante d'ornement
export const plantes = [
    {
        id: 'sauge',
        name: 'Sauge',
        image: '/IMG/plantes/sauge.png',
        alt: 'Plant de sauge en pot',
        description: 'Plante aromatique aux feuilles parfumées, alliée du corps et de l\'esprit.',
        medicinal: 'Elle facilite la digestion et soulage ballonnements et lourdeurs. En gargarisme, elle apaise les maux de gorge et assainit la bouche. Elle aide aussi à réduire la transpiration excessive et agit comme un antiseptique naturel.',
        spiritual: 'Brûlée, elle purifie les lieux et chasse les énergies négatives. On la garde à la maison pour se protéger du mauvais œil. Plante de la sagesse, elle apporte calme, clarté d\'esprit et bon jugement.',
        tipLabel: 'Usage',
        tip: '3 à 4 feuilles en infusion. À éviter pendant la grossesse.'
    },
    {
        id: 'hortensia',
        name: 'Hortensia',
        image: '/IMG/plantes/hortensia.png',
        alt: 'Jeune hortensia en pot',
        description: 'Arbuste ornemental aux grandes fleurs en boules, roses, bleues ou blanches.',
        medicinal: 'Surtout une plante d\'ornement. En herboristerie traditionnelle, sa racine était utilisée pour les reins et les voies urinaires. Mais ses feuilles, fleurs et bourgeons sont toxiques : on ne la consomme pas soi-même.',
        spiritual: 'Fleur de la gratitude et des sentiments sincères, on l\'offre pour dire merci ou demander pardon. Elle symbolise aussi l\'abondance et la prospérité, et apporte harmonie et sérénité à la maison.',
        tipLabel: 'Entretien',
        tip: 'mi-ombre, arrosage régulier. Toxique, hors de portée des enfants et animaux.'
    },
    {
        id: 'scille-leopard',
        name: 'Scille léopard',
        image: '/IMG/plantes/scille-leopard.png',
        alt: 'Scille léopard en pot',
        description: 'Petite plante à bulbe d\'Afrique australe, aux feuilles tachetées comme un léopard.',
        medicinal: 'Plante avant tout décorative, sans usage médicinal reconnu. Certaines plantes de sa famille servent en médecine traditionnelle africaine, mais son bulbe est légèrement toxique : on ne la consomme pas.',
        spiritual: 'Elle pousse en touffes serrées et se multiplie toute seule : on y voit un symbole de famille unie et de solidarité. Capable de traverser la sécheresse, elle incarne aussi la patience et la résilience.',
        tipLabel: 'Entretien',
        tip: 'beaucoup de lumière, peu d\'eau. Hors de portée des enfants et animaux.'
    },
    {
        id: 'crinum',
        name: 'Crinum',
        image: '/IMG/plantes/crinum.png',
        alt: 'Crinum en pot',
        description: 'Plante à gros bulbe aux longues feuilles et aux grandes fleurs blanches parfumées.',
        medicinal: 'Très utilisé en médecine traditionnelle africaine : son bulbe sert contre la toux, les douleurs, les plaies et les morsures de serpent. Mais il est toxique : seul un tradipraticien sait le préparer.',
        spiritual: 'Plante de protection, on la plante à l\'entrée des maisons et près des tombes pour garder les lieux. Son bulbe qui renaît chaque saison en fait aussi un symbole de force, de fidélité et de renouveau.',
        tipLabel: 'Entretien',
        tip: 'plein soleil, arrosage régulier. Toxique, hors de portée des enfants.'
    },
    {
        id: 'violette-de-feu',
        name: 'Violette de feu',
        image: '/IMG/plantes/violette-de-feu.png',
        alt: 'Violette de feu en pot',
        description: 'Petite plante tropicale aux feuilles cuivrées et aux fleurs rouge vif.',
        medicinal: 'Plante décorative, sans usage médicinal reconnu. Bonne nouvelle : elle n\'est pas toxique, et ne présente pas de danger pour les enfants ni les animaux de la maison.',
        spiritual: 'Avec ses feuilles couleur de braise et ses fleurs de feu, elle symbolise la chaleur, la passion et le courage. Ses tiges qui courent et s\'enracinent plus loin évoquent les liens qui unissent.',
        tipLabel: 'Entretien',
        tip: 'lumière douce sans soleil direct, terre humide, craint le froid.'
    },
    {
        id: 'oeil-de-jeune-fille',
        name: 'Œil de jeune fille',
        image: '/IMG/plantes/oeil-de-jeune-fille.png',
        alt: 'Œil de jeune fille en pot',
        description: 'Plante vivace au feuillage fin et aux fleurs jaunes lumineuses comme des petits soleils.',
        medicinal: 'Chez les Amérindiens et en Chine, les fleurs de certaines espèces se boivent en infusion, réputée apaisante et riche en antioxydants. Ces usages restent traditionnels. La plante n\'est pas toxique.',
        spiritual: 'Dans le langage des fleurs, elle signifie « toujours joyeux ». Ses fleurs dorées tournées vers le soleil symbolisent la gaieté, l\'optimisme et la bonne humeur qu\'elle apporte à la maison.',
        tipLabel: 'Entretien',
        tip: 'plein soleil, peu d\'eau. Couper les fleurs fanées pour qu\'elle refleurisse.'
    },
    {
        id: 'dracena-mouchete',
        name: 'Dracéna moucheté',
        image: '/IMG/plantes/dracena-mouchete.png',
        alt: 'Dracéna moucheté en pot',
        description: 'Arbuste d\'Afrique de l\'Ouest aux feuilles vertes semées de points dorés.',
        medicinal: 'Plante surtout décorative, sans usage médicinal reconnu. D\'autres dracénas servent en médecine traditionnelle africaine. Ses feuilles sont toxiques pour les chats et les chiens.',
        spiritual: 'En Afrique de l\'Ouest, les dracénas marquent les limites et les lieux sacrés. Ses feuilles mouchetées d\'or en font aussi une plante de chance et de prospérité, qui attire l\'abondance.',
        tipLabel: 'Entretien',
        tip: 'lumière douce, laisser sécher la terre entre deux arrosages. Hors de portée des animaux.'
    },
    {
        id: 'aglaonema',
        name: 'Aglaonema',
        image: '/IMG/plantes/aglaonema.png',
        alt: 'Aglaonema Lady Valentine en pot',
        description: 'Variété « Lady Valentine », aux feuilles roses bordées et mouchetées de vert.',
        medicinal: 'Plante décorative, sans usage médicinal reconnu. On la dit purificatrice d\'air, mais l\'effet dans une maison reste très faible. Sa sève est toxique et irrite la bouche et la peau.',
        spiritual: 'En Asie, l\'aglaonema est une plante porte-bonheur qui attire la chance et la prospérité. Avec ses feuilles roses, couleur de la Saint-Valentin, elle symbolise l\'amour, la tendresse et l\'harmonie.',
        tipLabel: 'Entretien',
        tip: 'lumière douce, terre légèrement humide. Toxique, hors de portée des enfants et animaux.'
    },
    {
        id: 'palmier-carton',
        name: 'Palmier carton',
        image: '/IMG/plantes/palmier-carton.png',
        alt: 'Palmier carton en pot',
        description: 'Cycas du Mexique aux feuilles épaisses et rigides, douces au toucher comme du carton.',
        medicinal: 'Aucun usage médicinal : c\'est une plante très toxique. Toutes ses parties, surtout les graines, sont dangereuses en cas d\'ingestion, et peuvent être mortelles pour les chiens.',
        spiritual: 'Sa famille existait déjà au temps des dinosaures : on l\'appelle un fossile vivant. Elle symbolise la longévité, l\'endurance et la sagesse des anciens. Sa croissance lente enseigne la patience.',
        tipLabel: 'Entretien',
        tip: 'beaucoup de lumière, peu d\'eau. Très toxique, hors de portée des enfants et animaux.'
    },
    {
        id: 'gingembre',
        name: 'Gingembre',
        image: '/IMG/plantes/gingembre.png',
        alt: 'Plant de gingembre en pot',
        description: 'Plante tropicale aux longues feuilles, cultivée pour sa racine piquante et parfumée.',
        medicinal: 'Sa racine calme les nausées et facilite la digestion. En tisane chaude, elle soulage le rhume et les maux de gorge. Elle est aussi reconnue pour son effet anti-inflammatoire et réchauffant.',
        spiritual: 'Plante de feu et d\'énergie, elle donne force et courage. On dit qu\'elle attire le succès et l\'argent, et protège contre les mauvaises influences. Elle symbolise aussi la vitalité et la passion.',
        tipLabel: 'Usage',
        tip: 'racine fraîche en tisane ou en jus. Avec modération si traitement anticoagulant.'
    },
    {
        id: 'frangipanier-pudique',
        name: 'Frangipanier pudique',
        image: '/IMG/plantes/frangipanier-pudique.png',
        alt: 'Frangipanier pudique en pot',
        description: 'Arbuste d\'Amérique tropicale aux feuilles en forme de cuillère et aux fleurs blanches.',
        medicinal: 'Plante décorative, sans usage médicinal reconnu. D\'autres frangipaniers servent en médecine traditionnelle pour la peau. Sa sève blanche est irritante et toxique : on ne la consomme pas.',
        spiritual: 'En Asie, le frangipanier est planté près des temples : il symbolise la dévotion et l\'immortalité. Ses fleurs blanches, qu\'on appelle « bouquet de mariée », représentent la pureté et les nouveaux départs.',
        tipLabel: 'Entretien',
        tip: 'plein soleil, peu d\'eau, craint le froid. Sève irritante, hors de portée des enfants.'
    },
    {
        id: 'herbe-a-panda',
        name: 'Herbe à panda',
        image: '/IMG/plantes/herbe-a-panda.png',
        alt: 'Herbe à panda en pot',
        description: 'Petite graminée d\'Asie aux fines feuilles, qui ressemble à un bambou miniature.',
        medicinal: 'Plante surtout décorative. En médecine chinoise, une espèce très proche sert contre la fièvre et les troubles urinaires. Ces usages restent traditionnels. Elle n\'est pas toxique.',
        spiritual: 'Comme le bambou dont elle a l\'allure, elle symbolise la souplesse et la résilience : elle plie sans rompre. En Asie, elle porte chance et apporte calme, fraîcheur et longévité à la maison.',
        tipLabel: 'Entretien',
        tip: 'lumière vive sans soleil brûlant, terre toujours humide.'
    },
    {
        id: 'zamioculcas',
        name: 'Zamioculcas',
        image: '/IMG/plantes/zamioculcas.png',
        alt: 'Zamioculcas en pot',
        description: 'Plante d\'Afrique de l\'Est aux feuilles vertes brillantes, presque indestructible.',
        medicinal: 'En Afrique de l\'Est, la médecine traditionnelle utilise ses feuilles contre les maux d\'oreille et ses racines contre les inflammations. Mais toute la plante est toxique : on ne la consomme pas.',
        spiritual: 'Surnommée « plante de l\'argent », elle attire la richesse et la prospérité dans la maison. Comme elle survit presque à tout, elle symbolise aussi la persévérance, la stabilité et la croissance.',
        tipLabel: 'Entretien',
        tip: 'lumière douce, très peu d\'eau. Toxique, hors de portée des enfants et animaux.'
    },
    {
        id: 'monstera-singe',
        name: 'Monstera singe',
        image: '/IMG/plantes/monstera-singe.png',
        alt: 'Monstera singe en pot',
        description: 'Liane d\'Amérique tropicale aux feuilles percées de trous, comme un masque de singe.',
        medicinal: 'Plante décorative, sans usage médicinal reconnu. Ses feuilles et ses tiges sont toxiques : elles irritent la bouche, la gorge et la peau. On ne la consomme pas.',
        spiritual: 'Ses feuilles trouées laissent passer la lumière : elles symbolisent l\'ouverture d\'esprit et le lâcher-prise. Liane qui grimpe toujours plus haut, elle représente aussi la croissance et l\'ambition.',
        tipLabel: 'Entretien',
        tip: 'lumière vive sans soleil direct, arroser quand le dessus de la terre sèche. Toxique.'
    },
    {
        id: 'herbe-a-calico',
        name: 'Herbe à calico',
        image: '/IMG/plantes/herbe-a-calico.png',
        alt: 'Herbe à calico en pot',
        description: 'Aussi appelée sanguinaire. Petite plante aux feuilles roses, rouges et jaunes.',
        medicinal: 'Surtout décorative. Des espèces proches sont utilisées en médecine traditionnelle africaine et asiatique pour soigner les plaies et calmer les inflammations. La plante n\'est pas connue comme toxique.',
        spiritual: 'Ses feuilles couleur de sang, d\'où son nom de sanguinaire, symbolisent la force de vie et la vitalité. Avec ses couleurs mêlées, elle apporte joie, chaleur et bonne humeur dans la maison.',
        tipLabel: 'Entretien',
        tip: 'plein soleil pour de belles couleurs, arrosage régulier. Pincer pour la garder touffue.'
    },
    {
        id: 'amanvive',
        name: 'Amanvivè',
        image: '/IMG/plantes/amanvive.png',
        alt: 'Amanvivè en pot',
        description: 'La feuille amère, arbuste d\'Afrique de l\'Ouest au goût très amer, cuisiné en sauce.',
        medicinal: 'Très utilisée en médecine traditionnelle : contre la fièvre et le paludisme, les maux de ventre et les vers. Elle aide la digestion, et des études s\'intéressent à son effet sur le sucre dans le sang.',
        spiritual: 'Selon la tradition, son amertume lave le corps et l\'esprit : on l\'utilise en bain de purification pour chasser le malheur. Elle rappelle que ce qui est amer peut guérir, et symbolise l\'endurance.',
        tipLabel: 'Usage',
        tip: 'feuilles bien lavées, en sauce ou en infusion. Avec prudence pendant la grossesse.'
    },
    {
        id: 'menthe',
        name: 'Menthe',
        image: '/IMG/plantes/menthe.png',
        alt: 'Plant de menthe en pot',
        description: 'Plante aromatique aux feuilles fraîches et parfumées, qui pousse vite et partout.',
        medicinal: 'Elle facilite la digestion et calme les ballonnements et les nausées. En infusion, elle dégage le nez quand on est enrhumé. Sa fraîcheur soulage les maux de tête et rafraîchit l\'haleine.',
        spiritual: 'Plante de l\'accueil, on l\'offre en thé pour honorer ses invités. On dit qu\'elle purifie la maison, éclaircit l\'esprit et attire l\'argent : certains glissent une feuille dans leur porte-monnaie.',
        tipLabel: 'Usage',
        tip: 'feuilles fraîches en infusion ou en thé. Avec modération en cas de reflux acide.'
    },
    {
        id: 'cactus-doigts-de-fee',
        name: 'Cactus doigts de fée',
        image: '/IMG/plantes/cactus-doigts-de-fee.png',
        alt: 'Cactus doigts de fée en pot',
        description: 'Petit cactus du Mexique aux tiges allongées comme des doigts, couvertes d\'épines dorées.',
        medicinal: 'Plante décorative, sans usage médicinal reconnu. Elle n\'est pas connue comme toxique, mais ses fines épines piquent et s\'accrochent à la peau : on la manipule avec des gants.',
        spiritual: 'Avec ses épines, le cactus est un gardien : on le place près de l\'entrée pour éloigner les mauvaises énergies. Il survit à la sécheresse et symbolise l\'endurance, la patience et la force tranquille.',
        tipLabel: 'Entretien',
        tip: 'plein soleil, très peu d\'eau. Laisser la terre bien sécher entre deux arrosages.'
    },
    {
        id: 'agrume',
        name: 'Agrume',
        image: '/IMG/plantes/agrume.png',
        alt: 'Jeune agrume en pot',
        description: 'Jeune citronnier, oranger ou mandarinier, aux feuilles brillantes et parfumées.',
        medicinal: 'En tisane, ses feuilles calment la nervosité et aident à dormir. Ses fruits, riches en vitamine C, soutiennent les défenses du corps et aident contre le rhume. Son écorce parfumée facilite la digestion.',
        spiritual: 'Les agrumes purifient : le citron sert à laver les lieux et chasser les mauvaises énergies. Leurs fruits dorés symbolisent l\'abondance et la prospérité, et la fleur d\'oranger la pureté et l\'amour.',
        tipLabel: 'Entretien',
        tip: 'plein soleil, arrosage régulier sans excès, terre bien drainée.'
    },
    {
        id: 'faux-erantheme',
        name: 'Faux éranthème',
        image: '/IMG/plantes/faux-erantheme.png',
        alt: 'Faux éranthème en pot',
        description: 'Arbuste tropical aux feuilles vertes veinées d\'or, très lumineux au jardin.',
        medicinal: 'Surtout décoratif. Des espèces proches sont utilisées en médecine traditionnelle en Asie et dans le Pacifique pour soigner les plaies et les maux de ventre. Il n\'est pas connu comme toxique.',
        spiritual: 'Ses feuilles parcourues de veines dorées évoquent la lumière et la richesse : il symbolise la prospérité, la vitalité et la bonne fortune. Il apporte gaieté et énergie positive à la maison.',
        tipLabel: 'Entretien',
        tip: 'soleil doux ou mi-ombre, arrosage régulier. Tailler pour le garder touffu.'
    },
    {
        id: 'palmier-de-salon',
        name: 'Palmier de salon',
        image: '/IMG/plantes/palmier-de-salon.png',
        alt: 'Palmier de salon en pot',
        description: 'Petit palmier d\'Amérique centrale aux palmes fines et légères, idéal à l\'intérieur.',
        medicinal: 'Plante décorative, sans usage médicinal reconnu. Bonne nouvelle : il n\'est pas toxique, et ne présente pas de danger pour les enfants ni les animaux de la maison.',
        spiritual: 'Depuis l\'Antiquité, la palme est le signe de la victoire et de la paix. Au salon, il symbolise l\'accueil et la sérénité, et apporte une atmosphère calme et apaisante à la maison.',
        tipLabel: 'Entretien',
        tip: 'lumière douce, supporte l\'ombre. Arrosage modéré, aime l\'air humide.'
    },
    {
        id: 'dragonnier',
        name: 'Dragonnier',
        image: '/IMG/plantes/dragonnier.png',
        alt: 'Dragonnier en pot',
        description: 'Arbuste de Madagascar aux feuilles vertes bordées de jaune, en rosettes.',
        medicinal: 'Surtout décoratif. À Madagascar, la médecine traditionnelle l\'utilise contre la fièvre. Une résine rouge tirée d\'autres dragonniers, le « sang-dragon », soignait les plaies. Toxique pour les chats et chiens.',
        spiritual: 'À Madagascar, on l\'appelle hasina : c\'est une plante sacrée, symbole de la force vitale et du pouvoir des rois. On la plante près des maisons et des tombeaux pour protéger et bénir les lieux.',
        tipLabel: 'Entretien',
        tip: 'lumière vive sans soleil direct, arroser quand la terre est sèche. Hors de portée des animaux.'
    },
    {
        id: 'arbre-a-monnaie',
        name: 'Arbre à monnaie',
        image: '/IMG/plantes/arbre-a-monnaie.png',
        alt: 'Arbre à monnaie au tronc tressé en pot',
        description: 'Pachira des zones humides d\'Amérique tropicale, au tronc souvent tressé.',
        medicinal: 'En Amérique centrale, la médecine traditionnelle utilise l\'infusion de son écorce contre les maux de tête et d\'estomac. Ses graines grillées se mangent, mais avec modération.',
        spiritual: 'En feng shui, il attire la chance et l\'argent. Ses cinq folioles évoquent les cinq éléments, et son tronc tressé est censé « retenir » la fortune dans la maison.',
        tipLabel: 'Entretien',
        tip: 'lumière vive sans soleil direct, arroser quand la terre est sèche en surface, sans eau stagnante.'
    },
    {
        id: 'cycas-du-japon',
        name: 'Cycas du Japon',
        image: '/IMG/plantes/cycas-du-japon.png',
        alt: 'Cycas du Japon en pot',
        description: 'Aussi appelé sagoutier, ce « fossile vivant » du sud du Japon pousse très lentement.',
        medicinal: 'La médecine traditionnelle chinoise a employé ses feuilles et ses graines contre la toux et les douleurs. Mais toute la plante est très toxique, surtout les graines : on ne la consomme jamais.',
        spiritual: 'Sa lignée existait déjà au temps des dinosaures : il symbolise la longévité, l\'endurance et la sagesse. Au Japon, on le plante dans les jardins de temples comme gardien du lieu.',
        tipLabel: 'Entretien',
        tip: 'lumière vive, laisser sécher la terre entre deux arrosages. Très toxique, hors de portée des enfants et animaux.'
    },
    {
        id: 'plante-araignee',
        name: 'Plante araignée',
        image: '/IMG/plantes/plante-araignee.png',
        alt: 'Plante araignée en pot avec ses rejets',
        description: 'Chlorophytum d\'Afrique australe aux feuilles rayées, qui fait pousser des bébés en cascade.',
        medicinal: 'La médecine traditionnelle chinoise l\'utilise contre la toux, la bronchite et les brûlures. Elle est surtout connue pour aider à assainir l\'air intérieur. Non toxique pour l\'humain et les animaux.',
        spiritual: 'Avec ses nombreux rejets, elle symbolise la famille, la fertilité et l\'abondance. On dit qu\'elle chasse les énergies négatives et apporte la paix dans la maison.',
        tipLabel: 'Entretien',
        tip: 'lumière vive sans soleil direct, garder la terre légèrement humide. Les bébés se bouturent facilement.'
    }
];
