gdjs.IntMirrorCode = {};
gdjs.IntMirrorCode.localVariables = [];
gdjs.IntMirrorCode.GDPluma_9595RojaObjects1= [];
gdjs.IntMirrorCode.GDPluma_9595RojaObjects2= [];
gdjs.IntMirrorCode.GDPluma_9595RojaObjects3= [];
gdjs.IntMirrorCode.GDBackgroundObjects1= [];
gdjs.IntMirrorCode.GDBackgroundObjects2= [];
gdjs.IntMirrorCode.GDBackgroundObjects3= [];
gdjs.IntMirrorCode.GDCursorObjects1= [];
gdjs.IntMirrorCode.GDCursorObjects2= [];
gdjs.IntMirrorCode.GDCursorObjects3= [];


gdjs.IntMirrorCode.asyncCallback24408028 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntMirrorCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Pluma_Roja"), gdjs.IntMirrorCode.GDPluma_9595RojaObjects2);

{for(var i = 0, len = gdjs.IntMirrorCode.GDPluma_9595RojaObjects2.length ;i < len;++i) {
    gdjs.IntMirrorCode.GDPluma_9595RojaObjects2[i].deleteFromScene(runtimeScene);
}
}gdjs.IntMirrorCode.localVariables.length = 0;
}
gdjs.IntMirrorCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntMirrorCode.localVariables);
for (const obj of gdjs.IntMirrorCode.GDPluma_9595RojaObjects1) asyncObjectsList.addObject("Pluma_Roja", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.1), (runtimeScene) => (gdjs.IntMirrorCode.asyncCallback24408028(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.IntMirrorCode.asyncCallback24412492 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntMirrorCode.localVariables);
{gdjs.evtTools.runtimeScene.popScene(runtimeScene);
}gdjs.IntMirrorCode.localVariables.length = 0;
}
gdjs.IntMirrorCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntMirrorCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.IntMirrorCode.asyncCallback24412492(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.IntMirrorCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntMirrorCode.GDCursorObjects2);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeInTimer");
}{gdjs.evtTools.input.hideCursor(runtimeScene);
}{for(var i = 0, len = gdjs.IntMirrorCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntMirrorCode.GDCursorObjects2[i].getBehavior("Opacity").setOpacity(0);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeInTimer") >= 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntMirrorCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntMirrorCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntMirrorCode.GDCursorObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeOutTimer") >= 0.6;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntMirrorCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntMirrorCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntMirrorCode.GDCursorObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
}
{ //Subevents
gdjs.IntMirrorCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntMirrorCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntMirrorCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntMirrorCode.GDCursorObjects2[i].getBehavior("Scale").setScale(0.25);
}
}{for(var i = 0, len = gdjs.IntMirrorCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntMirrorCode.GDCursorObjects2[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntMirrorCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntMirrorCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntMirrorCode.GDCursorObjects2[i].getBehavior("Animation").setAnimationName("Close");
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntMirrorCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.IntMirrorCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.IntMirrorCode.GDCursorObjects1[i].getBehavior("Animation").setAnimationName("Open");
}
}}

}


};gdjs.IntMirrorCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24383932);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\mirror_open.mp3", 3, false, 30, 1);
}}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.camera.clampCamera(runtimeScene, 0, 0, 1920, 3413, "", 0);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isScrollingDown(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.camera.getCameraBorderBottom(runtimeScene, "", 0) != 3413;
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.clampCamera(runtimeScene, 0, 0, 1920, 3413, "", 0);
}{gdjs.evtTools.camera.setCameraY(runtimeScene, gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0) + (125), "", 0);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isScrollingUp(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.camera.getCameraBorderTop(runtimeScene, "", 0) != 0;
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.clampCamera(runtimeScene, 0, 0, 1920, 3413, "", 0);
}{gdjs.evtTools.camera.setCameraY(runtimeScene, gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0) - (125), "", 0);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24405284);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeOutTimer");
}{gdjs.evtTools.input.hideCursor(runtimeScene);
}{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\mirror_close.mp3", 4, false, 30, 1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pluma_Roja"), gdjs.IntMirrorCode.GDPluma_9595RojaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntMirrorCode.GDPluma_9595RojaObjects1.length;i<l;++i) {
    if ( gdjs.IntMirrorCode.GDPluma_9595RojaObjects1[i].getBehavior("Draggable").wasJustDropped() ) {
        isConditionTrue_0 = true;
        gdjs.IntMirrorCode.GDPluma_9595RojaObjects1[k] = gdjs.IntMirrorCode.GDPluma_9595RojaObjects1[i];
        ++k;
    }
}
gdjs.IntMirrorCode.GDPluma_9595RojaObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(24407148);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\yippie.mp3", 5, false, 20, 1);
}{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(7), true);
}
{ //Subevents
gdjs.IntMirrorCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(7), false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pluma_Roja"), gdjs.IntMirrorCode.GDPluma_9595RojaObjects1);
{for(var i = 0, len = gdjs.IntMirrorCode.GDPluma_9595RojaObjects1.length ;i < len;++i) {
    gdjs.IntMirrorCode.GDPluma_9595RojaObjects1[i].hide(false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(7), true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pluma_Roja"), gdjs.IntMirrorCode.GDPluma_9595RojaObjects1);
{for(var i = 0, len = gdjs.IntMirrorCode.GDPluma_9595RojaObjects1.length ;i < len;++i) {
    gdjs.IntMirrorCode.GDPluma_9595RojaObjects1[i].hide();
}
}}

}


{


gdjs.IntMirrorCode.eventsList2(runtimeScene);
}


};

gdjs.IntMirrorCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.IntMirrorCode.GDPluma_9595RojaObjects1.length = 0;
gdjs.IntMirrorCode.GDPluma_9595RojaObjects2.length = 0;
gdjs.IntMirrorCode.GDPluma_9595RojaObjects3.length = 0;
gdjs.IntMirrorCode.GDBackgroundObjects1.length = 0;
gdjs.IntMirrorCode.GDBackgroundObjects2.length = 0;
gdjs.IntMirrorCode.GDBackgroundObjects3.length = 0;
gdjs.IntMirrorCode.GDCursorObjects1.length = 0;
gdjs.IntMirrorCode.GDCursorObjects2.length = 0;
gdjs.IntMirrorCode.GDCursorObjects3.length = 0;

gdjs.IntMirrorCode.eventsList3(runtimeScene);
gdjs.IntMirrorCode.GDPluma_9595RojaObjects1.length = 0;
gdjs.IntMirrorCode.GDPluma_9595RojaObjects2.length = 0;
gdjs.IntMirrorCode.GDPluma_9595RojaObjects3.length = 0;
gdjs.IntMirrorCode.GDBackgroundObjects1.length = 0;
gdjs.IntMirrorCode.GDBackgroundObjects2.length = 0;
gdjs.IntMirrorCode.GDBackgroundObjects3.length = 0;
gdjs.IntMirrorCode.GDCursorObjects1.length = 0;
gdjs.IntMirrorCode.GDCursorObjects2.length = 0;
gdjs.IntMirrorCode.GDCursorObjects3.length = 0;


return;

}

gdjs['IntMirrorCode'] = gdjs.IntMirrorCode;
