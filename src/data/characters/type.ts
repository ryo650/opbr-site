export type Character = {
    id: string;
    name: string;
    image: string;
    grade: "ex" | "bf" | "sp" | "star-4" | "star-3" | "star-2" | "free" | "exchange" | "cola" | "unknown";
    element:"red" | "blue" | "green" | "white" | "black";
    /** Exclude this character from standard pools on banners that opened before this timestamp. */
    firstScoutAt?: string;
    role: "attacker" | "defender" | "runner" | "unknown" ;
}
