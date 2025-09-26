gdjs.IntDrawerCode = {};
gdjs.IntDrawerCode.localVariables = [];
gdjs.IntDrawerCode.GDBackground_9595DeskObjects1= [];
gdjs.IntDrawerCode.GDBackground_9595DeskObjects2= [];
gdjs.IntDrawerCode.GDBackground_9595DeskObjects3= [];
gdjs.IntDrawerCode.GDKey_9595DoorObjects1= [];
gdjs.IntDrawerCode.GDKey_9595DoorObjects2= [];
gdjs.IntDrawerCode.GDKey_9595DoorObjects3= [];
gdjs.IntDrawerCode.GDPills_9595BoxObjects1= [];
gdjs.IntDrawerCode.GDPills_9595BoxObjects2= [];
gdjs.IntDrawerCode.GDPills_9595BoxObjects3= [];
gdjs.IntDrawerCode.GDCableObjects1= [];
gdjs.IntDrawerCode.GDCableObjects2= [];
gdjs.IntDrawerCode.GDCableObjects3= [];
gdjs.IntDrawerCode.GDChronoObjects1= [];
gdjs.IntDrawerCode.GDChronoObjects2= [];
gdjs.IntDrawerCode.GDChronoObjects3= [];
gdjs.IntDrawerCode.GDFlashlightObjects1= [];
gdjs.IntDrawerCode.GDFlashlightObjects2= [];
gdjs.IntDrawerCode.GDFlashlightObjects3= [];
gdjs.IntDrawerCode.GDMaskObjects1= [];
gdjs.IntDrawerCode.GDMaskObjects2= [];
gdjs.IntDrawerCode.GDMaskObjects3= [];
gdjs.IntDrawerCode.GDPerfumeObjects1= [];
gdjs.IntDrawerCode.GDPerfumeObjects2= [];
gdjs.IntDrawerCode.GDPerfumeObjects3= [];
gdjs.IntDrawerCode.GDPillsObjects1= [];
gdjs.IntDrawerCode.GDPillsObjects2= [];
gdjs.IntDrawerCode.GDPillsObjects3= [];
gdjs.IntDrawerCode.GDCursorObjects1= [];
gdjs.IntDrawerCode.GDCursorObjects2= [];
gdjs.IntDrawerCode.GDCursorObjects3= [];


gdjs.IntDrawerCode.asyncCallback23896932 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntDrawerCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Key_Door"), gdjs.IntDrawerCode.GDKey_9595DoorObjects2);

{for(var i = 0, len = gdjs.IntDrawerCode.GDKey_9595DoorObjects2.length ;i < len;++i) {
    gdjs.IntDrawerCode.GDKey_9595DoorObjects2[i].deleteFromScene(runtimeScene);
}
}gdjs.IntDrawerCode.localVariables.length = 0;
}
gdjs.IntDrawerCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntDrawerCode.localVariables);
for (const obj of gdjs.IntDrawerCode.GDKey_9595DoorObjects1) asyncObjectsList.addObject("Key_Door", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.1), (runtimeScene) => (gdjs.IntDrawerCode.asyncCallback23896932(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.IntDrawerCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Perfume"), gdjs.IntDrawerCode.GDPerfumeObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntDrawerCode.GDPerfumeObjects2.length;i<l;++i) {
    if ( gdjs.IntDrawerCode.GDPerfumeObjects2[i].getBehavior("Draggable").isDragged() ) {
        isConditionTrue_0 = true;
        gdjs.IntDrawerCode.GDPerfumeObjects2[k] = gdjs.IntDrawerCode.GDPerfumeObjects2[i];
        ++k;
    }
}
gdjs.IntDrawerCode.GDPerfumeObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23899380);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\perfume.mp3", 5, false, 40, 1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pills"), gdjs.IntDrawerCode.GDPillsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntDrawerCode.GDPillsObjects1.length;i<l;++i) {
    if ( gdjs.IntDrawerCode.GDPillsObjects1[i].getBehavior("Draggable").isDragged() ) {
        isConditionTrue_0 = true;
        gdjs.IntDrawerCode.GDPillsObjects1[k] = gdjs.IntDrawerCode.GDPillsObjects1[i];
        ++k;
    }
}
gdjs.IntDrawerCode.GDPillsObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23900668);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\pills.mp3", 5, false, 40, 1);
}}

}


};gdjs.IntDrawerCode.asyncCallback23904660 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntDrawerCode.localVariables);
{gdjs.evtTools.runtimeScene.popScene(runtimeScene);
}gdjs.IntDrawerCode.localVariables.length = 0;
}
gdjs.IntDrawerCode.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntDrawerCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.IntDrawerCode.asyncCallback23904660(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.IntDrawerCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntDrawerCode.GDCursorObjects2);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeInTimer");
}{gdjs.evtTools.input.hideCursor(runtimeScene);
}{for(var i = 0, len = gdjs.IntDrawerCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntDrawerCode.GDCursorObjects2[i].getBehavior("Opacity").setOpacity(0);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeInTimer") >= 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntDrawerCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntDrawerCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntDrawerCode.GDCursorObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeOutTimer") >= 0.6;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntDrawerCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntDrawerCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntDrawerCode.GDCursorObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
}
{ //Subevents
gdjs.IntDrawerCode.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntDrawerCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntDrawerCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntDrawerCode.GDCursorObjects2[i].getBehavior("Scale").setScale(0.25);
}
}{for(var i = 0, len = gdjs.IntDrawerCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntDrawerCode.GDCursorObjects2[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntDrawerCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntDrawerCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntDrawerCode.GDCursorObjects2[i].getBehavior("Animation").setAnimationName("Close");
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntDrawerCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.IntDrawerCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.IntDrawerCode.GDCursorObjects1[i].getBehavior("Animation").setAnimationName("Open");
}
}}

}


};gdjs.IntDrawerCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23891460);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.input.hideCursor(runtimeScene);
}{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\clock.mp3", 5, true, 40, 1);
}{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\drawer_open.mp3", 3, false, 40, 1);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeInTimer");
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23894156);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.input.hideCursor(runtimeScene);
}{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\drawer_close.mp3", 4, false, 40, 1);
}{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 5);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeOutTimer");
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Key_Door"), gdjs.IntDrawerCode.GDKey_9595DoorObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntDrawerCode.GDKey_9595DoorObjects1.length;i<l;++i) {
    if ( gdjs.IntDrawerCode.GDKey_9595DoorObjects1[i].getBehavior("Draggable").wasJustDropped() ) {
        isConditionTrue_0 = true;
        gdjs.IntDrawerCode.GDKey_9595DoorObjects1[k] = gdjs.IntDrawerCode.GDKey_9595DoorObjects1[i];
        ++k;
    }
}
gdjs.IntDrawerCode.GDKey_9595DoorObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23895724);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\pick_up_key.mp3", 4, false, 15, 1);
}{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(10), true);
}
{ //Subevents
gdjs.IntDrawerCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(10), false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Key_Door"), gdjs.IntDrawerCode.GDKey_9595DoorObjects1);
{for(var i = 0, len = gdjs.IntDrawerCode.GDKey_9595DoorObjects1.length ;i < len;++i) {
    gdjs.IntDrawerCode.GDKey_9595DoorObjects1[i].hide(false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(10), true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Key_Door"), gdjs.IntDrawerCode.GDKey_9595DoorObjects1);
{for(var i = 0, len = gdjs.IntDrawerCode.GDKey_9595DoorObjects1.length ;i < len;++i) {
    gdjs.IntDrawerCode.GDKey_9595DoorObjects1[i].hide();
}
}}

}


{


gdjs.IntDrawerCode.eventsList1(runtimeScene);
}


{


gdjs.IntDrawerCode.eventsList3(runtimeScene);
}


};

gdjs.IntDrawerCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.IntDrawerCode.GDBackground_9595DeskObjects1.length = 0;
gdjs.IntDrawerCode.GDBackground_9595DeskObjects2.length = 0;
gdjs.IntDrawerCode.GDBackground_9595DeskObjects3.length = 0;
gdjs.IntDrawerCode.GDKey_9595DoorObjects1.length = 0;
gdjs.IntDrawerCode.GDKey_9595DoorObjects2.length = 0;
gdjs.IntDrawerCode.GDKey_9595DoorObjects3.length = 0;
gdjs.IntDrawerCode.GDPills_9595BoxObjects1.length = 0;
gdjs.IntDrawerCode.GDPills_9595BoxObjects2.length = 0;
gdjs.IntDrawerCode.GDPills_9595BoxObjects3.length = 0;
gdjs.IntDrawerCode.GDCableObjects1.length = 0;
gdjs.IntDrawerCode.GDCableObjects2.length = 0;
gdjs.IntDrawerCode.GDCableObjects3.length = 0;
gdjs.IntDrawerCode.GDChronoObjects1.length = 0;
gdjs.IntDrawerCode.GDChronoObjects2.length = 0;
gdjs.IntDrawerCode.GDChronoObjects3.length = 0;
gdjs.IntDrawerCode.GDFlashlightObjects1.length = 0;
gdjs.IntDrawerCode.GDFlashlightObjects2.length = 0;
gdjs.IntDrawerCode.GDFlashlightObjects3.length = 0;
gdjs.IntDrawerCode.GDMaskObjects1.length = 0;
gdjs.IntDrawerCode.GDMaskObjects2.length = 0;
gdjs.IntDrawerCode.GDMaskObjects3.length = 0;
gdjs.IntDrawerCode.GDPerfumeObjects1.length = 0;
gdjs.IntDrawerCode.GDPerfumeObjects2.length = 0;
gdjs.IntDrawerCode.GDPerfumeObjects3.length = 0;
gdjs.IntDrawerCode.GDPillsObjects1.length = 0;
gdjs.IntDrawerCode.GDPillsObjects2.length = 0;
gdjs.IntDrawerCode.GDPillsObjects3.length = 0;
gdjs.IntDrawerCode.GDCursorObjects1.length = 0;
gdjs.IntDrawerCode.GDCursorObjects2.length = 0;
gdjs.IntDrawerCode.GDCursorObjects3.length = 0;

gdjs.IntDrawerCode.eventsList4(runtimeScene);
gdjs.IntDrawerCode.GDBackground_9595DeskObjects1.length = 0;
gdjs.IntDrawerCode.GDBackground_9595DeskObjects2.length = 0;
gdjs.IntDrawerCode.GDBackground_9595DeskObjects3.length = 0;
gdjs.IntDrawerCode.GDKey_9595DoorObjects1.length = 0;
gdjs.IntDrawerCode.GDKey_9595DoorObjects2.length = 0;
gdjs.IntDrawerCode.GDKey_9595DoorObjects3.length = 0;
gdjs.IntDrawerCode.GDPills_9595BoxObjects1.length = 0;
gdjs.IntDrawerCode.GDPills_9595BoxObjects2.length = 0;
gdjs.IntDrawerCode.GDPills_9595BoxObjects3.length = 0;
gdjs.IntDrawerCode.GDCableObjects1.length = 0;
gdjs.IntDrawerCode.GDCableObjects2.length = 0;
gdjs.IntDrawerCode.GDCableObjects3.length = 0;
gdjs.IntDrawerCode.GDChronoObjects1.length = 0;
gdjs.IntDrawerCode.GDChronoObjects2.length = 0;
gdjs.IntDrawerCode.GDChronoObjects3.length = 0;
gdjs.IntDrawerCode.GDFlashlightObjects1.length = 0;
gdjs.IntDrawerCode.GDFlashlightObjects2.length = 0;
gdjs.IntDrawerCode.GDFlashlightObjects3.length = 0;
gdjs.IntDrawerCode.GDMaskObjects1.length = 0;
gdjs.IntDrawerCode.GDMaskObjects2.length = 0;
gdjs.IntDrawerCode.GDMaskObjects3.length = 0;
gdjs.IntDrawerCode.GDPerfumeObjects1.length = 0;
gdjs.IntDrawerCode.GDPerfumeObjects2.length = 0;
gdjs.IntDrawerCode.GDPerfumeObjects3.length = 0;
gdjs.IntDrawerCode.GDPillsObjects1.length = 0;
gdjs.IntDrawerCode.GDPillsObjects2.length = 0;
gdjs.IntDrawerCode.GDPillsObjects3.length = 0;
gdjs.IntDrawerCode.GDCursorObjects1.length = 0;
gdjs.IntDrawerCode.GDCursorObjects2.length = 0;
gdjs.IntDrawerCode.GDCursorObjects3.length = 0;


return;

}

gdjs['IntDrawerCode'] = gdjs.IntDrawerCode;
