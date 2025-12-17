import Buyable from "./Buyable";
export default class Movie implements Buyable {
    constructor(
        public id: number,
        public name: string,
        public price: number,
        public year: number,
        public country: string,
        public genre: string,
        public slogan: string,
        public duration: number,
    ) { }
}