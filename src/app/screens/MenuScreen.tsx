import { useState } from 'react';
import { ScreenType, MenuItem, CartItem } from '../types';
import { Button } from '../components/Button';
import { ArrowLeft, Search, Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

interface MenuScreenProps {
  onNavigate: (screen: ScreenType) => void;
  cart: CartItem[];
  addToCart: (item: MenuItem, quantity: number, instructions?: string) => void;
}

const CATEGORIES = ['All', 'Pizzas', 'Appetizers', 'Entrees', 'Desserts', 'Beverages', 'Cocktails'];

const MOCK_MENU: MenuItem[] = [
  // Pizzas
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Classic wood-fired pizza with fresh mozzarella, tomato sauce, basil, and extra virgin olive oil.',
    price: 18.00,
    category: 'Pizzas',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=75&auto=format&fit=crop',
    badges: ['Vegetarian']
  },
  {
    id: '2',
    name: 'Pepperoni Supreme',
    description: 'Loaded with premium pepperoni, mozzarella cheese, and our signature tomato sauce.',
    price: 22.00,
    category: 'Pizzas',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=75&auto=format&fit=crop',
    badges: []
  },
  {
    id: '3',
    name: 'BBQ Chicken Pizza',
    description: 'Grilled chicken, red onions, cilantro, and tangy BBQ sauce on a crispy crust.',
    price: 24.00,
    category: 'Pizzas',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=75&auto=format&fit=crop',
    badges: []
  },
  {
    id: '4',
    name: 'Vegetarian Delight',
    description: 'Bell peppers, mushrooms, olives, onions, and fresh tomatoes with mozzarella.',
    price: 20.00,
    category: 'Pizzas',
    image: 'https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=600&q=75&auto=format&fit=crop',
    badges: ['Vegetarian']
  },
  {
    id: '5',
    name: 'Meat Lovers',
    description: 'Pepperoni, sausage, bacon, ham, and ground beef with extra cheese.',
    price: 26.00,
    category: 'Pizzas',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=600&q=75&auto=format&fit=crop',
    badges: []
  },
  
  // Appetizers
  {
    id: '6',
    name: 'Garlic Bread',
    description: 'Freshly baked bread with garlic butter, herbs, and melted mozzarella.',
    price: 8.00,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1573140401552-388e3ead0b5e?w=600&q=75&auto=format&fit=crop',
    badges: ['Vegetarian']
  },
  {
    id: '7',
    name: 'Buffalo Wings',
    description: 'Crispy chicken wings tossed in spicy buffalo sauce, served with ranch dip.',
    price: 14.00,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=600&q=75&auto=format&fit=crop',
    badges: []
  },
  {
    id: '8',
    name: 'Mozzarella Sticks',
    description: 'Golden fried mozzarella cheese sticks with marinara sauce.',
    price: 10.00,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1531749668029-2db88e4276c7?w=600&q=75&auto=format&fit=crop',
    badges: ['Vegetarian']
  },
  
  // Entrees
  {
    id: '9',
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon grilled to perfection, served with roasted vegetables and lemon butter sauce.',
    price: 28.00,
    category: 'Entrees',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=75&auto=format&fit=crop',
    badges: ['Gluten-Free']
  },
  {
    id: '10',
    name: 'Ribeye Steak',
    description: 'Premium 12oz ribeye steak with garlic mashed potatoes and seasonal vegetables.',
    price: 35.00,
    category: 'Entrees',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=75&auto=format&fit=crop',
    badges: ['Gluten-Free']
  },
  {
    id: '11',
    name: 'Chicken Alfredo Pasta',
    description: 'Creamy alfredo sauce with grilled chicken over fettuccine pasta.',
    price: 22.00,
    category: 'Entrees',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&q=75&auto=format&fit=crop',
    badges: []
  },
  
  // Desserts
  {
    id: '12',
    name: 'Tiramisu',
    description: 'Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream.',
    price: 9.00,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=75&auto=format&fit=crop',
    badges: ['Vegetarian']
  },
  {
    id: '13',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with a molten center, served with vanilla ice cream.',
    price: 10.00,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&q=75&auto=format&fit=crop',
    badges: ['Vegetarian']
  },
  {
    id: '14',
    name: 'Cheesecake',
    description: 'Creamy New York-style cheesecake with berry compote.',
    price: 8.00,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&q=75&auto=format&fit=crop',
    badges: ['Vegetarian']
  },
  
  // Beverages
  {
    id: '15',
    name: 'Fresh Lemonade',
    description: 'Freshly squeezed lemonade with mint.',
    price: 5.00,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9d?w=600&q=75&auto=format&fit=crop',
    badges: ['Vegan']
  },
  {
    id: '16',
    name: 'Iced Coffee',
    description: 'Cold brew coffee served over ice with your choice of milk.',
    price: 6.00,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=600&q=75&auto=format&fit=crop',
    badges: []
  },
  
  // Cocktails (Lounge)
  {
    id: '17',
    name: 'Ohana Sunset',
    description: 'Signature cocktail with rum, passion fruit, pineapple juice, and a splash of grenadine.',
    price: 12.00,
    category: 'Cocktails',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=75&auto=format&fit=crop',
    badges: []
  },
  {
    id: '18',
    name: 'Mojito',
    description: 'Classic Cuban cocktail with white rum, fresh mint, lime, sugar, and soda water.',
    price: 10.00,
    category: 'Cocktails',
    image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=600&q=75&auto=format&fit=crop',
    badges: []
  },
  {
    id: '19',
    name: 'Margarita',
    description: 'Tequila, triple sec, and fresh lime juice served on the rocks with salt rim.',
    price: 11.00,
    category: 'Cocktails',
    image: 'https://images.unsplash.com/photo-1609951651556-5334e2706168?w=600&q=75&auto=format&fit=crop',
    badges: []
  },
  {
    id: '20',
    name: 'Espresso Martini',
    description: 'Vodka, coffee liqueur, and fresh espresso shaken to perfection.',
    price: 13.00,
    category: 'Cocktails',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=600&q=75&auto=format&fit=crop',
    badges: []
  }
];

export const MenuScreen = ({ onNavigate, cart, addToCart }: MenuScreenProps) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [modalQuantity, setModalQuantity] = useState(1);
  const [modalInstructions, setModalInstructions] = useState('');
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());

  const filteredItems = MOCK_MENU.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartTotalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="flex flex-col h-full relative pt-32 px-6 max-w-7xl mx-auto">
      {/* Header with Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 items-center justify-between z-30 bg-[#FDFBF7] pb-4 pt-4 -mx-6 px-6">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <Button variant="ghost" size="sm" onClick={() => onNavigate('HOME')}>
            <ArrowLeft size={20} className="mr-2" /> Back
          </Button>
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8D6E63]" size={18} />
            <input 
              type="text"
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#D7CCC8] focus:border-[#8D6E63] focus:ring-1 focus:ring-[#8D6E63] outline-none"
            />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={clsx(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                activeCategory === cat 
                  ? "bg-[#5D4037] text-white shadow-md" 
                  : "bg-white text-[#5D4037] border border-[#D7CCC8] hover:bg-[#8D6E63]/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-32">
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.id}
            layoutId={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#D7CCC8]/30 hover:shadow-md transition-shadow cursor-pointer flex flex-col h-full group"
            onClick={() => setSelectedItem(item)}
          >
            <div className="h-48 overflow-hidden relative bg-gray-100">
              {!loadedImages.has(item.id) && (
                <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse" />
              )}
              <ImageWithFallback 
                src={item.image} 
                alt={item.name} 
                className={cn(
                  "w-full h-full object-cover transition-all duration-500 group-hover:scale-105",
                  loadedImages.has(item.id) ? "opacity-100" : "opacity-0"
                )}
                loading="lazy"
                onLoad={() => setLoadedImages(prev => new Set(prev).add(item.id))}
              />
              <div className="absolute top-2 right-2 flex gap-1">
                {item.badges.map(badge => (
                  <span 
                    key={badge} 
                    className="bg-white/90 backdrop-blur-sm text-[10px] font-bold px-2 py-1 rounded-full text-[#5D4037] uppercase tracking-wider"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-4 flex flex-col flex-1">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg text-[#3E2723]">{item.name}</h3>
                <span className="font-bold text-[#8D6E63]">GH₵ {item.price.toFixed(2)}</span>
              </div>
              <p className="text-sm text-[#5D4037]/70 line-clamp-2 mb-4 flex-1">{item.description}</p>
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full mt-auto"
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(item, 1);
                  }}
                >
                  <Plus size={16} className="mr-2" /> 
                  <span>Add</span>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" 
            onClick={() => {
              setSelectedItem(null);
              setModalQuantity(1);
              setModalInstructions('');
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <motion.div 
              layoutId={selectedItem.id}
              className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl relative max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <button 
                onClick={() => {
                  setSelectedItem(null);
                  setModalQuantity(1);
                  setModalInstructions('');
                }}
                className="absolute top-4 right-4 z-10 bg-white/50 backdrop-blur-md p-2 rounded-full hover:bg-white transition-colors"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
              
              <div className="h-64 relative bg-gray-100">
                <ImageWithFallback 
                  src={selectedItem.image} 
                  alt={selectedItem.name} 
                  className="w-full h-full object-cover" 
                />
              </div>
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-bold text-[#3E2723]">{selectedItem.name}</h2>
                  <span className="text-xl font-bold text-[#8D6E63]">GH₵ {selectedItem.price.toFixed(2)}</span>
                </div>
                
                <p className="text-[#5D4037]/80 mb-6 leading-relaxed">
                  {selectedItem.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                   {selectedItem.badges.map(badge => (
                    <span key={badge} className="bg-[#8D6E63]/10 text-[#8D6E63] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {badge}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mb-6">
                  <div className="flex-1">
                    <label className="text-sm font-medium text-[#5D4037] mb-1 block">Special Instructions</label>
                    <input 
                      className="w-full border border-[#D7CCC8] rounded-lg px-3 py-2 text-sm" 
                      placeholder="e.g. No onions"
                      value={modalInstructions || ''}
                      onChange={(e) => setModalInstructions(e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="mt-8 pt-6 border-t border-[#D7CCC8] flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <button 
                        onClick={() => setModalQuantity(Math.max(1, modalQuantity - 1))}
                        className="w-8 h-8 rounded-full border border-[#D7CCC8] flex items-center justify-center hover:bg-[#FDFBF7] transition-colors"
                      >
                        -
                      </button>
                      <span className="font-bold min-w-[2rem] text-center">{modalQuantity}</span>
                      <button 
                        onClick={() => setModalQuantity(modalQuantity + 1)}
                        className="w-8 h-8 rounded-full border border-[#D7CCC8] flex items-center justify-center hover:bg-[#FDFBF7] transition-colors"
                      >
                        +
                      </button>
                   </div>
                   <Button onClick={() => {
                     addToCart(selectedItem, modalQuantity, modalInstructions);
                     setSelectedItem(null);
                     setModalQuantity(1);
                     setModalInstructions('');
                   }}>
                     Add to Order - GH₵ {(selectedItem.price * modalQuantity).toFixed(2)}
                   </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Cart Button */}
      {cartTotalItems > 0 && (
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="fixed bottom-6 right-6 left-6 md:left-auto md:w-96 z-[100]"
        >
          <Button 
            className="w-full flex items-center justify-between shadow-xl py-4" 
            onClick={() => onNavigate('CART')}
          >
            <div className="flex items-center gap-3">
              <span className="bg-white/20 px-2 py-1 rounded text-sm font-bold">
                {cartTotalItems}
              </span>
              <span>View Order</span>
            </div>
            <span className="font-bold">GH₵ {cartTotalPrice.toFixed(2)}</span>
          </Button>
        </motion.div>
      )}
    </div>
  );
};
