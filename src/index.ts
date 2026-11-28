console.log('Hello there!');

const hello: string | undefined = process.env.HELLO;

console.log(`My HELLO envvar is : '${hello}'`);
