const mineflayer = require('mineflayer')
function createBot () {
const bot = mineflayer.createBot({
  host: 'TurtleKH.aternos.me', //ACA VA LA IP DE TU SERVIDOR  // SERVER IP
  username: 'TurtleMC', // ACA VA EL NOMBRE DEL BOT  // BOT NAME
  port: 28604, // PUERTO DEL SERVIDOR // SERVER PORT
  version: '1.16.5',
})

bot.on('spawn', () => {
  bot.chat('/register 12345678')  
});

//NO TOCAR/// DO NOT TOUCH

bot.on("move", function() {
  //triggers when the bot moves
  //DONT MODIFY THE CODE, THIS CODE WAS CREATED BY TurtleKH (YOUTUBE TurtleKH). READ THE LICENSE.

  bot.setControlState("jump", true); //continuously jumps
  setTimeout(() => {
    //sets a delay
    bot.setControlState("jump", true); //stops jumping
  }, 1000); //delay time
  //DONT MODIFY THE CODE, THIS CODE WAS CREATED BY TurtleKH (YOUTUBE TurtleKH). READ THE LICENSE.

  setTimeout(() => {
    //sets a delay
  //DONT MODIFY THE CODE, THIS CODE WAS CREATED BY TurtleKH (YOUTUBE TurtleKH). READ THE LICENSE.
    bot.setControlState("forward", true); //continuously walks forward
    setTimeout(() => {
      //sets a delay
      bot.setControlState("forward", true); //stops walking forward
    }, 500); //delay time
  }, 1000); //delay time
  //DONT MODIFY THE CODE, THIS CODE WAS CREATED BY TurtleKH (YOUTUBE TurtleKH). READ THE LICENSE.

  setTimeout(() => {
    //sets a delay
    bot.setControlState("back", true); //continuously walks backwards
    setTimeout(() => {
      //sets a delay
      bot.setControlState("back", true); //stops walking backwards
    }, 500); //delay time
  }, 2000); //delay time

  setTimeout(() => {
    //sets a delay
  //DONT MODIFY THE CODE, THIS CODE WAS CREATED BY TurtleKH (YOUTUBE TurtleKH). READ THE LICENSE.
    bot.setControlState("right", true); //continuously walks right
    setTimeout(() => {
      //sets a delay
      bot.setControlState("right", true); //stops walking right
    }, 2000); //delay time
  }, 500); //delay time

  setTimeout(() => {
    //sets a delay
    bot.setControlState("left", true); //continuously walks lefz
    setTimeout(() => {
      //sets a delay
      bot.setControlState("left", true); //stops walking left
    }, 2000); //delay time
  }, 500); //delay time
});
  //DONT MODIFY THE CODE, THIS CODE WAS CREATED BY TurtleKH (YOUTUBE TurtleKH). READ THE LICENSE.

bot.on('kicked', console.log)
bot.on('error', console.log)
bot.on('end', createBot)
}

createBot()


  //DONT MODIFY THE CODE, THIS CODE WAS CREATED BY TurtleKH (YOUTUBE TurtleKH). READ THE LICENSE.
