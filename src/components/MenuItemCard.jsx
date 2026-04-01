const MenuItemCard = ({ item, onAdd, disabled }) => {
  return (
    <article className="card menu-card">
      <div>
        <h4>{item.name}</h4>
        <p className="price">₹{Number(item.price).toFixed(2)}</p>
      </div>
      <button className="button" onClick={() => onAdd(item)} disabled={disabled}>
        Add to Cart
      </button>
    </article>
  );
};

export default MenuItemCard;
