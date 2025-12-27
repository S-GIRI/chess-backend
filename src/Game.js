import { WebSocket } from "ws";
import { Chess } from 'chess.js';
import { GAME_OVER, INIT_GAME } from "./messages.js";
import { MOVE } from "./messages.js";
export class Game {
    player1;
    player2;
    board;
    moves;
    startTime;
    constructor(player1, player2) {
        this.player1 = player1;
        this.player2 = player2;
        this.board = new Chess();
        this.moves = [];
        this.startTime = new Date();
        this.player1.send(JSON.stringify({
            type: INIT_GAME,
            payload: {
                color: "white"
            }
        }));
        this.player2.send(JSON.stringify({
            type: INIT_GAME,
            payload: {
                color: "black"
            }
        }));
    }
    makeMove(socket, move) {
        if (this.board.turn() === 'w' && socket !== this.player1) {
            return;
        }
        if (this.board.turn() === 'b' && socket !== this.player2) {
            return;
        }
        try {
            this.board.move(move);
        }
        catch (e) {
            console.log(e);
            return;
        }
        if (this.board.isGameOver()) {
            //snd game over msg to both players
            this.player1.emit(JSON.stringify({
                type: GAME_OVER,
                payload: {
                    winner: this.board.turn() === "w" ? "black" : "white"
                }
            }));
            this.player2.emit(JSON.stringify({
                type: GAME_OVER,
                payload: {
                    winner: this.board.turn() === "w" ? "black" : "white"
                }
            }));
            return;
        }
        if (this.board.turn() === 'b') {
            this.player2.emit(JSON.stringify({
                type: MOVE,
                payload: move
            }));
        }
        else {
            this.player1.emit(JSON.stringify({
                type: MOVE,
                payload: move
            }));
        }
    }
}
//# sourceMappingURL=Game.js.map