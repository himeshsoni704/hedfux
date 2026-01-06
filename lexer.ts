//let x=24+(foo*bar);

export enum TokenType{
    Number, Identifier, Equals, Let, OpenParen, CloseParen, BinaryOperator 
}
export interface Token {
    value: string;
    type: TokenType;
}
export tokenize(sourceCode: string): Token[]
{ 
    const tokens = new Array<Token>();
    const src = sourceCode.split("");
    while (src.length > 0) {
        if (src[0] == '(')
            

    }
    return tokens;
    
}