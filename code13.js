gdjs.IntChickenCode = {};
gdjs.IntChickenCode.localVariables = [];
gdjs.IntChickenCode.GDBackground_9595ChickenObjects1= [];
gdjs.IntChickenCode.GDBackground_9595ChickenObjects2= [];
gdjs.IntChickenCode.GDBackground_9595ChickenObjects3= [];
gdjs.IntChickenCode.GDFinalKeyObjects1= [];
gdjs.IntChickenCode.GDFinalKeyObjects2= [];
gdjs.IntChickenCode.GDFinalKeyObjects3= [];
gdjs.IntChickenCode.GDCursorObjects1= [];
gdjs.IntChickenCode.GDCursorObjects2= [];
gdjs.IntChickenCode.GDCursorObjects3= [];


gdjs.IntChickenCode.asyncCallback22781356 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntChickenCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("FinalKey"), gdjs.IntChickenCode.GDFinalKeyObjects2);

{for(var i = 0, len = gdjs.IntChickenCode.GDFinalKeyObjects2.length ;i < len;++i) {
    gdjs.IntChickenCode.GDFinalKeyObjects2[i].deleteFromScene(runtimeScene);
}
}gdjs.IntChickenCode.localVariables.length = 0;
}
gdjs.IntChickenCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntChickenCode.localVariables);
for (const obj of gdjs.IntChickenCode.GDFinalKeyObjects1) asyncObjectsList.addObject("FinalKey", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.1), (runtimeScene) => (gdjs.IntChickenCode.asyncCallback22781356(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.IntChickenCode.asyncCallback22733924 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntChickenCode.localVariables);
{gdjs.evtTools.runtimeScene.popScene(runtimeScene);
}gdjs.IntChickenCode.localVariables.length = 0;
}
gdjs.IntChickenCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntChickenCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.IntChickenCode.asyncCallback22733924(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.IntChickenCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntChickenCode.GDCursorObjects2);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeInTimer");
}{gdjs.evtTools.input.hideCursor(runtimeScene);
}{for(var i = 0, len = gdjs.IntChickenCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntChickenCode.GDCursorObjects2[i].getBehavior("Opacity").setOpacity(0);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeInTimer") >= 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntChickenCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntChickenCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntChickenCode.GDCursorObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeOutTimer") >= 0.6;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntChickenCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntChickenCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntChickenCode.GDCursorObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
}
{ //Subevents
gdjs.IntChickenCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntChickenCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntChickenCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntChickenCode.GDCursorObjects2[i].getBehavior("Scale").setScale(0.25);
}
}{for(var i = 0, len = gdjs.IntChickenCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntChickenCode.GDCursorObjects2[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntChickenCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntChickenCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntChickenCode.GDCursorObjects2[i].getBehavior("Animation").setAnimationName("Close");
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntChickenCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.IntChickenCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.IntChickenCode.GDCursorObjects1[i].getBehavior("Animation").setAnimationName("Open");
}
}}

}


};gdjs.IntChickenCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22706740);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.input.hideCursor(runtimeScene);
}{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\chicken.mp3", 3, false, 50, 1);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeInTimer");
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22756428);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.input.hideCursor(runtimeScene);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeOutTimer");
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("FinalKey"), gdjs.IntChickenCode.GDFinalKeyObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntChickenCode.GDFinalKeyObjects1.length;i<l;++i) {
    if ( gdjs.IntChickenCode.GDFinalKeyObjects1[i].getBehavior("Draggable").wasJustDropped() ) {
        isConditionTrue_0 = true;
        gdjs.IntChickenCode.GDFinalKeyObjects1[k] = gdjs.IntChickenCode.GDFinalKeyObjects1[i];
        ++k;
    }
}
gdjs.IntChickenCode.GDFinalKeyObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22780812);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\pick_up_key.mp3", 5, false, 15, 1);
}{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(15), true);
}
{ //Subevents
gdjs.IntChickenCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(15), false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FinalKey"), gdjs.IntChickenCode.GDFinalKeyObjects1);
{for(var i = 0, len = gdjs.IntChickenCode.GDFinalKeyObjects1.length ;i < len;++i) {
    gdjs.IntChickenCode.GDFinalKeyObjects1[i].hide(false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(15), true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FinalKey"), gdjs.IntChickenCode.GDFinalKeyObjects1);
{for(var i = 0, len = gdjs.IntChickenCode.GDFinalKeyObjects1.length ;i < len;++i) {
    gdjs.IntChickenCode.GDFinalKeyObjects1[i].hide();
}
}}

}


{


gdjs.IntChickenCode.eventsList2(runtimeScene);
}


};

gdjs.IntChickenCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.IntChickenCode.GDBackground_9595ChickenObjects1.length = 0;
gdjs.IntChickenCode.GDBackground_9595ChickenObjects2.length = 0;
gdjs.IntChickenCode.GDBackground_9595ChickenObjects3.length = 0;
gdjs.IntChickenCode.GDFinalKeyObjects1.length = 0;
gdjs.IntChickenCode.GDFinalKeyObjects2.length = 0;
gdjs.IntChickenCode.GDFinalKeyObjects3.length = 0;
gdjs.IntChickenCode.GDCursorObjects1.length = 0;
gdjs.IntChickenCode.GDCursorObjects2.length = 0;
gdjs.IntChickenCode.GDCursorObjects3.length = 0;

gdjs.IntChickenCode.eventsList3(runtimeScene);
gdjs.IntChickenCode.GDBackground_9595ChickenObjects1.length = 0;
gdjs.IntChickenCode.GDBackground_9595ChickenObjects2.length = 0;
gdjs.IntChickenCode.GDBackground_9595ChickenObjects3.length = 0;
gdjs.IntChickenCode.GDFinalKeyObjects1.length = 0;
gdjs.IntChickenCode.GDFinalKeyObjects2.length = 0;
gdjs.IntChickenCode.GDFinalKeyObjects3.length = 0;
gdjs.IntChickenCode.GDCursorObjects1.length = 0;
gdjs.IntChickenCode.GDCursorObjects2.length = 0;
gdjs.IntChickenCode.GDCursorObjects3.length = 0;


return;

}

gdjs['IntChickenCode'] = gdjs.IntChickenCode;
