import  { useContext } from 'react'
import { BookContext } from '../../BookContext';

export const Wishlist = () => {
  const { addedToWishlist } = useContext(BookContext);
  return (
    <div>

    </div>
  )
}
