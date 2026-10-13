"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pokemon = void 0;
class Pokemon {
    props;
    constructor(props) {
        this.props = props;
    }
    get id() {
        return this.props.id;
    }
    set id(id) {
        this.id = id;
    }
    get name() {
        return this.props.name;
    }
    set name(name) {
        this.name = name;
    }
    get type() {
        return this.props.type;
    }
    set type(type) {
        this.type = type;
    }
    get hp() {
        return this.props.hp;
    }
    set hp(hp) {
        this.hp = hp;
    }
    set level(level) {
        this.level = level;
    }
    get level() {
        return this.level;
    }
}
exports.Pokemon = Pokemon;
