import Cart from '../service/Cart';
import Book from '../domain/Book';
import MusicAlbum from '../domain/MusicAlbum';
import Movie from '../domain/Movie';


test('add and items', () => {
    const cart = new Cart();
    const book = new Book(1, 'Book', 300, 'Author', 300);
    cart.add(book);

    expect(cart.items).toEqual([book]);
});

test('total without discount', () => {
    const cart = new Cart();
    cart.add(new Book(1, 'Book', 300, 'Author', 300));
    cart.add(new MusicAlbum(2, 'Album', 400, 'Artist'));
    expect(cart.total()).toBe(700);
});

test('total with discount', () => {
    const cart = new Cart();

    cart.add(new Movie(3, 'Movie', 1000, 2024, 'USA', 'Action', 'Boom', 120));

    expect(cart.totalWithDiscount(20)).toBe(800);
});

test('remove by id', () => {
    const cart = new Cart();

    const book = new Book(1, 'Book', 400, 'Author', 300);
    const album = new MusicAlbum(2, 'Album', 300, 'Artist');

    cart.add(book);
    cart.add(album);
    cart.removeById(1);

    expect(cart.items).toEqual([album]);
});

test('remove from empty cart', () => {
    const cart = new Cart();

    cart.removeById(999);

    expect(cart.items).toEqual([]);
});
