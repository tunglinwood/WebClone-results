// 获取购车中的购买数量
function cartNum(id) {
  let num = ''
  let cart = ShoppingCart('_cart_').get(id);// 获取缓存中的购买数量 
  if (cart) {
    num = cart.num
  } else {
    num = ''
  }
  return num;
}

