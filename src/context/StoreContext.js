import { createContext, useContext, useReducer, useEffect, useMemo } from 'react';
import { defaultState, STORAGE_KEY } from '../data/initialData';
import { getProducts } from '../services/productApi';

const StoreContext = createContext(null);

function generateId(prefix) {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function cloneState(state) {
  return {
    products: state.products.map((product) => ({
      ...product,
      colors: product.colors ? [...product.colors] : [],
    })),
    cart: state.cart.map((item) => ({ ...item })),
    orders: state.orders.map((order) => ({
      ...order,
      items: order.items ? order.items.map((item) => ({ ...item })) : [],
      customer: order.customer ? { ...order.customer } : undefined,
    })),
  };
}

function loadInitialState() {
  if (typeof window === 'undefined') {
    return cloneState(defaultState);
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return cloneState(defaultState);
  }

  try {
    const parsed = JSON.parse(stored);
    return cloneState({
      products: Array.isArray(parsed.products) && parsed.products.length ? parsed.products : defaultState.products,
      cart: Array.isArray(parsed.cart) ? parsed.cart : defaultState.cart,
      orders: Array.isArray(parsed.orders) ? parsed.orders : defaultState.orders,
    });
  } catch (error) {
    console.warn('[StoreContext] Failed to parse stored data, falling back to defaults.', error);
    return cloneState(defaultState);
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_PRODUCTS': {
      const { products } = action.payload;
      const validProducts = products.filter((product) => product && product.id);
      const productIds = new Set(validProducts.map((product) => product.id));

      return {
        ...state,
        products: validProducts,
        cart: state.cart.filter((item) => productIds.has(item.productId)),
      };
    }

    case 'ADD_TO_CART': {
      const { product, quantity } = action.payload;
      const existingItem = state.cart.find((item) => item.productId === product.id);

      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
              : item
          ),
        };
      }

      return {
        ...state,
        cart: [
          ...state.cart,
          {
            id: generateId('cart-item'),
            productId: product.id,
            quantity: Math.min(quantity, product.stock),
            price: product.price,
          },
        ],
      };
    }

    case 'UPDATE_CART_ITEM': {
      const { productId, quantity } = action.payload;
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.max(1, quantity) }
              : item
          )
          .filter((item) => item.quantity > 0),
      };
    }

    case 'REMOVE_FROM_CART': {
      const { productId } = action.payload;
      return {
        ...state,
        cart: state.cart.filter((item) => item.productId !== productId),
      };
    }

    case 'CLEAR_CART':
      return {
        ...state,
        cart: [],
      };

    case 'ADD_PRODUCT': {
      const { product } = action.payload;
      return {
        ...state,
        products: [
          {
            ...product,
            id: product.id ?? generateId('p'),
            colors: Array.isArray(product.colors) ? product.colors : [],
          },
          ...state.products,
        ],
      };
    }

    case 'UPDATE_PRODUCT': {
      const { product } = action.payload;
      return {
        ...state,
        products: state.products.map((existing) =>
          existing.id === product.id ? { ...existing, ...product } : existing
        ),
      };
    }

    case 'DELETE_PRODUCT': {
      const { productId } = action.payload;
      return {
        ...state,
        products: state.products.filter((product) => product.id !== productId),
        cart: state.cart.filter((item) => item.productId !== productId),
      };
    }

    case 'PLACE_ORDER': {
      const { order } = action.payload;
      return {
        ...state,
        cart: [],
        orders: [
          {
            ...order,
            id: order.id ?? generateId('o'),
            createdAt: new Date().toISOString(),
            status: 'Processing',
          },
          ...state.orders,
        ],
      };
    }

    case 'UPDATE_ORDER_STATUS': {
      const { orderId, status } = action.payload;
      return {
        ...state,
        orders: state.orders.map((order) =>
          order.id === orderId ? { ...order, status } : order
        ),
      };
    }

    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, defaultState, loadInitialState);

  useEffect(() => {
    let isActive = true;

    async function fetchProducts() {
      try {
        const response = await getProducts();
        if (!isActive || !Array.isArray(response)) {
          return;
        }

        const normalizedProducts = response
          .map((product) => {
            if (!product) {
              return null;
            }

            const colors = typeof product.color === 'string'
              ? product.color.split(',').map((color) => color.trim()).filter(Boolean)
              : Array.isArray(product.color)
                ? product.color
                : [];

            const parsedPrice = Number(product.price);
            const parsedStock = Number(product.stock);
            const parsedRating = Number(product.rating);

            return {
              id: product.id ?? generateId('p'),
              name: product.name ?? 'Untitled Product',
              category: product.category
                ? product.category.charAt(0).toUpperCase() + product.category.slice(1)
                : 'Uncategorized',
              price: Number.isFinite(parsedPrice) ? parsedPrice : 0,
              stock: Number.isFinite(parsedStock) ? parsedStock : 0,
              rating: Number.isFinite(parsedRating) ? parsedRating : 4.5,
              featured: false,
              description: product.description ?? '',
              image: product.image_url ?? '',
              colors,
            };
          })
          .filter(Boolean);

        dispatch({ type: 'SET_PRODUCTS', payload: { products: normalizedProducts } });
      } catch (error) {
        console.warn('[StoreContext] Failed to load products from API.', error);
      }
    }

    fetchProducts();

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const derived = useMemo(() => {
    const cartItems = state.cart.map((item) => {
      const product = state.products.find((p) => p.id === item.productId);
      return product
        ? {
            ...item,
            product,
            lineTotal: item.quantity * product.price,
          }
        : null;
    }).filter(Boolean);

    const cartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
    const cartSubtotal = cartItems.reduce((total, item) => total + item.lineTotal, 0);
    const taxRate = 0.085;
    const cartTax = cartSubtotal * taxRate;
    const cartTotal = cartSubtotal + cartTax;

    const totalRevenue = state.orders.reduce((total, order) => total + order.total, 0);
    const recentOrders = state.orders.slice(0, 5);
    const topProducts = state.products
      .map((product) => {
        const orderQuantity = state.orders.reduce((count, order) => {
          const lineItem = order.items?.find((item) => item.productId === product.id);
          return count + (lineItem ? lineItem.quantity : 0);
        }, 0);
        return { ...product, orderQuantity };
      })
      .sort((a, b) => b.orderQuantity - a.orderQuantity)
      .slice(0, 3);

    return {
      cartItems,
      cartQuantity,
      cartSubtotal,
      cartTax,
      cartTotal,
      taxRate,
      totalRevenue,
      recentOrders,
      topProducts,
    };
  }, [state.cart, state.orders, state.products]);

  const actions = useMemo(
    () => ({
      addToCart: (product, quantity = 1) =>
        dispatch({ type: 'ADD_TO_CART', payload: { product, quantity } }),
      updateCartItem: (productId, quantity) =>
        dispatch({ type: 'UPDATE_CART_ITEM', payload: { productId, quantity } }),
      removeFromCart: (productId) =>
        dispatch({ type: 'REMOVE_FROM_CART', payload: { productId } }),
      clearCart: () => dispatch({ type: 'CLEAR_CART' }),
      addProduct: (product) =>
        dispatch({ type: 'ADD_PRODUCT', payload: { product } }),
      updateProduct: (product) =>
        dispatch({ type: 'UPDATE_PRODUCT', payload: { product } }),
      deleteProduct: (productId) =>
        dispatch({ type: 'DELETE_PRODUCT', payload: { productId } }),
      placeOrder: (order) =>
        dispatch({ type: 'PLACE_ORDER', payload: { order } }),
      updateOrderStatus: (orderId, status) =>
        dispatch({ type: 'UPDATE_ORDER_STATUS', payload: { orderId, status } }),
    }),
    []
  );

  const value = useMemo(
    () => ({
      state,
      ...derived,
      ...actions,
    }),
    [state, derived, actions]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}


