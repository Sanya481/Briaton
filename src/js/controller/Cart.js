import { initAddToCartProduct } from '@/view/cart/CartAddItem.js';
import { initRemoveCartProduct } from '@/view/cart/CartRemoveItem.js';
import { renderCartProducts } from '@/view/cart/CartRender.js';
import { initCartAction } from '@/view/cart/OpenCart.js';
import { renderEmptyBlock } from '@/view/cart/RenderEmptyBlock.js';
import { updateCartClasses } from '@/view/cart/UpdateCartClasses.js';
import { updateCartCount } from '@/view/cart/UpdateCartCount.js';
import { createCartLogic } from '@/logic/CartLogic.js';

let cartStore;
let cartLogic;

/**
 * Инициализация корзины
 * @param {Object} receivedCartStore - Хранилище корзины
 * @param {Object} receivedCatalogStore - Хранилище каталога
 */
export const initCart = (receivedCartStore, receivedCatalogStore) => {
  cartStore = receivedCartStore;
  cartLogic = createCartLogic(receivedCartStore, receivedCatalogStore);

  initCartAction(
    () => cartStore.setState({ isOpen: !cartStore.getState().isOpen }),
    () => {
      if (cartStore.getState().isOpen) cartStore.setState({ isOpen: false });
    },
  );

  initAddToCartProduct((productId) => {
    cartLogic.addItemToCart(productId);
  });

  initRemoveCartProduct((productId) => {
    cartLogic.removeItemFromCart(productId);
  });

  cartStore.subscribe((state) => {
    updateCart(state);
  });
};

/**
 * Обновление отображения корзины
 */
export const updateCart = (state) => {
  updateCartClasses(state.isOpen);
  updateCartCount(state.totalCount);

  if (state.isOpen && state.cartProducts.length > 0) {
    renderCartProducts(state.cartProducts);
  } else {
    renderEmptyBlock();
  }
};
