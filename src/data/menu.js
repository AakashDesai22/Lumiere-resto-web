import lobsterBisqueImg from '../assets/images/menu_lobster_bisque.png';
import rackOfLambImg from '../assets/images/menu_rack_of_lamb.png';
import chocolateSouffleImg from '../assets/images/menu_chocolate_souffle.png';

import menuWagyu from '../assets/images/menu_wagyu.jpg';
import menuScallop from '../assets/images/menu_scallop.jpg';
import menuRisotto from '../assets/images/menu_risotto.jpg';
import menuCod from '../assets/images/menu_cod.jpg';
import menuDuck from '../assets/images/menu_duck.jpg';
import menuOrb from '../assets/images/menu_orb.jpg';
import menuTart from '../assets/images/menu_tart.jpg';
import menuElixir from '../assets/images/menu_elixir.jpg';
import menuOldFashioned from '../assets/images/menu_old_fashioned.jpg';

export const MENU_CATEGORIES = ['Starters', 'Mains', 'Desserts', 'Drinks'];

export const MENU_ITEMS = [
    {
        id: 1,
        category: 'Starters',
        title: 'Smoked Wagyu Carpaccio',
        price: '$42',
        description: 'A5 Wagyu beef, truffle pearls, aged parmesan, smoke infusion.',
        image: menuWagyu
    },
    {
        id: 2,
        category: 'Starters',
        title: 'Scallop & Caviar',
        price: '$38',
        description: 'Hokkaido scallops, Ossetra caviar, saffron foam, micro herbs.',
        image: menuScallop
    },
    {
        id: 101,
        category: 'Starters',
        title: 'Lobster Bisque',
        price: '$32',
        description: 'Creamy Maine lobster broth, crème fraîche, chives, Cognac flambé.',
        image: lobsterBisqueImg
    },
    {
        id: 3,
        category: 'Mains',
        title: 'Truffle Risotto',
        price: '$55',
        description: 'Acquerello rice, black winter truffle, gold leaf, wild mushrooms.',
        image: menuRisotto
    },
    {
        id: 4,
        category: 'Mains',
        title: 'Glazed Black Cod',
        price: '$68',
        description: 'Miso marinade, bok choy, ginger dashi, lotus root chips.',
        image: menuCod
    },
    {
        id: 102,
        category: 'Mains',
        title: 'Herb-Crusted Rack of Lamb',
        price: '$75',
        description: 'Colorado lamb, Dijon mustard, fresh herbs, fondant potatoes, rosemary jus.',
        image: rackOfLambImg
    },
    {
        id: 105,
        category: 'Mains',
        title: 'Pan-Seared Duck Breast',
        price: '$62',
        description: 'Cherry reduction, parsnip purée, roasted heritage carrots.',
        image: menuDuck
    },
    {
        id: 5,
        category: 'Desserts',
        title: 'Golden Chocolate Sphere',
        price: '$35',
        description: 'Dark Valrhona chocolate, hazelnut praline, warm caramel pour.',
        image: menuOrb
    },
    {
        id: 103,
        category: 'Desserts',
        title: 'Decadent Chocolate Soufflé',
        price: '$28',
        description: 'Hot chocolate soufflé, raspberry coulis, Madagascar vanilla bean ice cream.',
        image: chocolateSouffleImg
    },
    {
        id: 106,
        category: 'Desserts',
        title: 'Lemon Basil Tart',
        price: '$26',
        description: 'Zesty lemon curd, basil gel, meringue shards.',
        image: menuTart
    },
    {
        id: 6,
        category: 'Drinks',
        title: 'Midnight Elixir',
        price: '$24',
        description: 'Blackberry reduction, charcoal-infused gin, gold dust, rosemary smoke.',
        image: menuElixir
    },
    {
        id: 107,
        category: 'Drinks',
        title: 'Smoked Old Fashioned',
        price: '$28',
        description: 'Aged bourbon, maple syrup, angostura bitters, hickory smoke.',
        image: menuOldFashioned
    }
];
