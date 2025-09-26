gdjs.TitleCode = {};
gdjs.TitleCode.localVariables = [];
gdjs.TitleCode.GDPressObjects1= [];
gdjs.TitleCode.GDPressObjects2= [];
gdjs.TitleCode.GDPressObjects3= [];
gdjs.TitleCode.GDTitleObjects1= [];
gdjs.TitleCode.GDTitleObjects2= [];
gdjs.TitleCode.GDTitleObjects3= [];
gdjs.TitleCode.GDBackgroundObjects1= [];
gdjs.TitleCode.GDBackgroundObjects2= [];
gdjs.TitleCode.GDBackgroundObjects3= [];
gdjs.TitleCode.GDBackground_9595BlurObjects1= [];
gdjs.TitleCode.GDBackground_9595BlurObjects2= [];
gdjs.TitleCode.GDBackground_9595BlurObjects3= [];


gdjs.TitleCode.asyncCallback22607644 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.TitleCode.localVariables);
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Menu");
}gdjs.TitleCode.localVariables.length = 0;
}
gdjs.TitleCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.TitleCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.01), (runtimeScene) => (gdjs.TitleCode.asyncCallback22607644(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.TitleCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22598836);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}{gdjs.evtTools.input.hideCursor(runtimeScene);
}{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "assets\\sounds\\bgm_menus.mp3", 10, true, 50, 1);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22605124);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Background_Blur"), gdjs.TitleCode.GDBackground_9595BlurObjects2);
gdjs.copyArray(runtimeScene.getObjects("Press"), gdjs.TitleCode.GDPressObjects2);
gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.TitleCode.GDTitleObjects2);
{gdjs.evtTools.sound.playSound(runtimeScene, "assets\\sounds\\button_enter.mp3", false, 50, 1);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeOutTitle");
}{for(var i = 0, len = gdjs.TitleCode.GDTitleObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDTitleObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.5, true);
}
}{for(var i = 0, len = gdjs.TitleCode.GDPressObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDPressObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.5, true);
}
}{for(var i = 0, len = gdjs.TitleCode.GDBackground_9595BlurObjects2.length ;i < len;++i) {
    gdjs.TitleCode.GDBackground_9595BlurObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.5, true);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeOutTitle") >= 1;
if (isConditionTrue_0) {

{ //Subevents
gdjs.TitleCode.eventsList0(runtimeScene);} //End of subevents
}

}


};gdjs.TitleCode.eventsList2 = function(runtimeScene) {

{


gdjs.TitleCode.eventsList1(runtimeScene);
}


};

gdjs.TitleCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.TitleCode.GDPressObjects1.length = 0;
gdjs.TitleCode.GDPressObjects2.length = 0;
gdjs.TitleCode.GDPressObjects3.length = 0;
gdjs.TitleCode.GDTitleObjects1.length = 0;
gdjs.TitleCode.GDTitleObjects2.length = 0;
gdjs.TitleCode.GDTitleObjects3.length = 0;
gdjs.TitleCode.GDBackgroundObjects1.length = 0;
gdjs.TitleCode.GDBackgroundObjects2.length = 0;
gdjs.TitleCode.GDBackgroundObjects3.length = 0;
gdjs.TitleCode.GDBackground_9595BlurObjects1.length = 0;
gdjs.TitleCode.GDBackground_9595BlurObjects2.length = 0;
gdjs.TitleCode.GDBackground_9595BlurObjects3.length = 0;

gdjs.TitleCode.eventsList2(runtimeScene);
gdjs.TitleCode.GDPressObjects1.length = 0;
gdjs.TitleCode.GDPressObjects2.length = 0;
gdjs.TitleCode.GDPressObjects3.length = 0;
gdjs.TitleCode.GDTitleObjects1.length = 0;
gdjs.TitleCode.GDTitleObjects2.length = 0;
gdjs.TitleCode.GDTitleObjects3.length = 0;
gdjs.TitleCode.GDBackgroundObjects1.length = 0;
gdjs.TitleCode.GDBackgroundObjects2.length = 0;
gdjs.TitleCode.GDBackgroundObjects3.length = 0;
gdjs.TitleCode.GDBackground_9595BlurObjects1.length = 0;
gdjs.TitleCode.GDBackground_9595BlurObjects2.length = 0;
gdjs.TitleCode.GDBackground_9595BlurObjects3.length = 0;


return;

}

gdjs['TitleCode'] = gdjs.TitleCode;
