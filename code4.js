gdjs.GameOverCode = {};
gdjs.GameOverCode.localVariables = [];
gdjs.GameOverCode.GDGo_9595Back_9595MenuObjects1= [];
gdjs.GameOverCode.GDGo_9595Back_9595MenuObjects2= [];
gdjs.GameOverCode.GDBackground_9595BlurObjects1= [];
gdjs.GameOverCode.GDBackground_9595BlurObjects2= [];
gdjs.GameOverCode.GDGameObjects1= [];
gdjs.GameOverCode.GDGameObjects2= [];
gdjs.GameOverCode.GDOverObjects1= [];
gdjs.GameOverCode.GDOverObjects2= [];
gdjs.GameOverCode.GDBackgroundObjects1= [];
gdjs.GameOverCode.GDBackgroundObjects2= [];
gdjs.GameOverCode.GDFadeObjects1= [];
gdjs.GameOverCode.GDFadeObjects2= [];
gdjs.GameOverCode.GDB6Objects1= [];
gdjs.GameOverCode.GDB6Objects2= [];
gdjs.GameOverCode.GDPressObjects1= [];
gdjs.GameOverCode.GDPressObjects2= [];


gdjs.GameOverCode.asyncCallback23551372 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.GameOverCode.localVariables);
{gdjs.evtTools.sound.playSound(runtimeScene, "assets\\sounds\\bgm_menus.mp3", false, 60, 1);
}gdjs.GameOverCode.localVariables.length = 0;
}
gdjs.GameOverCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.GameOverCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(3), (runtimeScene) => (gdjs.GameOverCode.asyncCallback23551372(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.GameOverCode.asyncCallback23557316 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.GameOverCode.localVariables);
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Menu");
}gdjs.GameOverCode.localVariables.length = 0;
}
gdjs.GameOverCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.GameOverCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.01), (runtimeScene) => (gdjs.GameOverCode.asyncCallback23557316(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.GameOverCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}{gdjs.evtTools.input.hideCursor(runtimeScene);
}{gdjs.evtTools.sound.playSound(runtimeScene, "assets\\sounds\\game_over.mp3", false, 100, 1);
}
{ //Subevents
gdjs.GameOverCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fade"), gdjs.GameOverCode.GDFadeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameOverCode.GDFadeObjects1.length;i<l;++i) {
    if ( gdjs.GameOverCode.GDFadeObjects1[i].getBehavior("Opacity").getOpacity() > 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameOverCode.GDFadeObjects1[k] = gdjs.GameOverCode.GDFadeObjects1[i];
        ++k;
    }
}
gdjs.GameOverCode.GDFadeObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameOverCode.GDFadeObjects1 */
{for(var i = 0, len = gdjs.GameOverCode.GDFadeObjects1.length ;i < len;++i) {
    gdjs.GameOverCode.GDFadeObjects1[i].getBehavior("Opacity").setOpacity(gdjs.GameOverCode.GDFadeObjects1[i].getBehavior("Opacity").getOpacity() + (gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene) - 5));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23553572);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("B6"), gdjs.GameOverCode.GDB6Objects1);
gdjs.copyArray(runtimeScene.getObjects("Background_Blur"), gdjs.GameOverCode.GDBackground_9595BlurObjects1);
gdjs.copyArray(runtimeScene.getObjects("Game"), gdjs.GameOverCode.GDGameObjects1);
gdjs.copyArray(runtimeScene.getObjects("Go_Back_Menu"), gdjs.GameOverCode.GDGo_9595Back_9595MenuObjects1);
gdjs.copyArray(runtimeScene.getObjects("Over"), gdjs.GameOverCode.GDOverObjects1);
gdjs.copyArray(runtimeScene.getObjects("Press"), gdjs.GameOverCode.GDPressObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeOutTitle");
}{for(var i = 0, len = gdjs.GameOverCode.GDB6Objects1.length ;i < len;++i) {
    gdjs.GameOverCode.GDB6Objects1[i].getBehavior("Tween").addObjectOpacityTween2("FadeOut", 0, "linear", 1, true);
}
}{for(var i = 0, len = gdjs.GameOverCode.GDGameObjects1.length ;i < len;++i) {
    gdjs.GameOverCode.GDGameObjects1[i].getBehavior("Tween").addObjectOpacityTween2("FadeOut", 0, "linear", 1, true);
}
}{for(var i = 0, len = gdjs.GameOverCode.GDOverObjects1.length ;i < len;++i) {
    gdjs.GameOverCode.GDOverObjects1[i].getBehavior("Tween").addObjectOpacityTween2("FadeOut", 0, "linear", 1, true);
}
}{for(var i = 0, len = gdjs.GameOverCode.GDPressObjects1.length ;i < len;++i) {
    gdjs.GameOverCode.GDPressObjects1[i].getBehavior("Tween").addObjectOpacityTween2("FadeOut", 0, "linear", 1, true);
}
}{for(var i = 0, len = gdjs.GameOverCode.GDGo_9595Back_9595MenuObjects1.length ;i < len;++i) {
    gdjs.GameOverCode.GDGo_9595Back_9595MenuObjects1[i].getBehavior("Tween").addObjectOpacityTween2("FadeOut", 0, "linear", 1, true);
}
}{for(var i = 0, len = gdjs.GameOverCode.GDBackground_9595BlurObjects1.length ;i < len;++i) {
    gdjs.GameOverCode.GDBackground_9595BlurObjects1[i].getBehavior("Tween").addObjectOpacityTween2("FadeOut", 0, "linear", 1, true);
}
}{runtimeScene.getGame().getVariables().getFromIndex(17).setNumber(1);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeOutTitle") >= 1;
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameOverCode.eventsList1(runtimeScene);} //End of subevents
}

}


};

gdjs.GameOverCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GameOverCode.GDGo_9595Back_9595MenuObjects1.length = 0;
gdjs.GameOverCode.GDGo_9595Back_9595MenuObjects2.length = 0;
gdjs.GameOverCode.GDBackground_9595BlurObjects1.length = 0;
gdjs.GameOverCode.GDBackground_9595BlurObjects2.length = 0;
gdjs.GameOverCode.GDGameObjects1.length = 0;
gdjs.GameOverCode.GDGameObjects2.length = 0;
gdjs.GameOverCode.GDOverObjects1.length = 0;
gdjs.GameOverCode.GDOverObjects2.length = 0;
gdjs.GameOverCode.GDBackgroundObjects1.length = 0;
gdjs.GameOverCode.GDBackgroundObjects2.length = 0;
gdjs.GameOverCode.GDFadeObjects1.length = 0;
gdjs.GameOverCode.GDFadeObjects2.length = 0;
gdjs.GameOverCode.GDB6Objects1.length = 0;
gdjs.GameOverCode.GDB6Objects2.length = 0;
gdjs.GameOverCode.GDPressObjects1.length = 0;
gdjs.GameOverCode.GDPressObjects2.length = 0;

gdjs.GameOverCode.eventsList2(runtimeScene);
gdjs.GameOverCode.GDGo_9595Back_9595MenuObjects1.length = 0;
gdjs.GameOverCode.GDGo_9595Back_9595MenuObjects2.length = 0;
gdjs.GameOverCode.GDBackground_9595BlurObjects1.length = 0;
gdjs.GameOverCode.GDBackground_9595BlurObjects2.length = 0;
gdjs.GameOverCode.GDGameObjects1.length = 0;
gdjs.GameOverCode.GDGameObjects2.length = 0;
gdjs.GameOverCode.GDOverObjects1.length = 0;
gdjs.GameOverCode.GDOverObjects2.length = 0;
gdjs.GameOverCode.GDBackgroundObjects1.length = 0;
gdjs.GameOverCode.GDBackgroundObjects2.length = 0;
gdjs.GameOverCode.GDFadeObjects1.length = 0;
gdjs.GameOverCode.GDFadeObjects2.length = 0;
gdjs.GameOverCode.GDB6Objects1.length = 0;
gdjs.GameOverCode.GDB6Objects2.length = 0;
gdjs.GameOverCode.GDPressObjects1.length = 0;
gdjs.GameOverCode.GDPressObjects2.length = 0;


return;

}

gdjs['GameOverCode'] = gdjs.GameOverCode;
