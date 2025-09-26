gdjs.IntDeskCode = {};
gdjs.IntDeskCode.localVariables = [];
gdjs.IntDeskCode.GDBackground_9595DeskObjects1= [];
gdjs.IntDeskCode.GDBackground_9595DeskObjects2= [];
gdjs.IntDeskCode.GDBackground_9595DeskObjects3= [];
gdjs.IntDeskCode.GDCalculatorObjects1= [];
gdjs.IntDeskCode.GDCalculatorObjects2= [];
gdjs.IntDeskCode.GDCalculatorObjects3= [];
gdjs.IntDeskCode.GDPapersObjects1= [];
gdjs.IntDeskCode.GDPapersObjects2= [];
gdjs.IntDeskCode.GDPapersObjects3= [];
gdjs.IntDeskCode.GDKey_9595DoorObjects1= [];
gdjs.IntDeskCode.GDKey_9595DoorObjects2= [];
gdjs.IntDeskCode.GDKey_9595DoorObjects3= [];
gdjs.IntDeskCode.GDDSObjects1= [];
gdjs.IntDeskCode.GDDSObjects2= [];
gdjs.IntDeskCode.GDDSObjects3= [];
gdjs.IntDeskCode.GDPenObjects1= [];
gdjs.IntDeskCode.GDPenObjects2= [];
gdjs.IntDeskCode.GDPenObjects3= [];
gdjs.IntDeskCode.GDPen_95952Objects1= [];
gdjs.IntDeskCode.GDPen_95952Objects2= [];
gdjs.IntDeskCode.GDPen_95952Objects3= [];
gdjs.IntDeskCode.GDCameraObjects1= [];
gdjs.IntDeskCode.GDCameraObjects2= [];
gdjs.IntDeskCode.GDCameraObjects3= [];
gdjs.IntDeskCode.GDPin_9595YellowObjects1= [];
gdjs.IntDeskCode.GDPin_9595YellowObjects2= [];
gdjs.IntDeskCode.GDPin_9595YellowObjects3= [];
gdjs.IntDeskCode.GDPin_9595BlueObjects1= [];
gdjs.IntDeskCode.GDPin_9595BlueObjects2= [];
gdjs.IntDeskCode.GDPin_9595BlueObjects3= [];
gdjs.IntDeskCode.GDPin_9595GreenObjects1= [];
gdjs.IntDeskCode.GDPin_9595GreenObjects2= [];
gdjs.IntDeskCode.GDPin_9595GreenObjects3= [];
gdjs.IntDeskCode.GDPin_9595RedObjects1= [];
gdjs.IntDeskCode.GDPin_9595RedObjects2= [];
gdjs.IntDeskCode.GDPin_9595RedObjects3= [];
gdjs.IntDeskCode.GDGlue_9595BarObjects1= [];
gdjs.IntDeskCode.GDGlue_9595BarObjects2= [];
gdjs.IntDeskCode.GDGlue_9595BarObjects3= [];
gdjs.IntDeskCode.GDCutterObjects1= [];
gdjs.IntDeskCode.GDCutterObjects2= [];
gdjs.IntDeskCode.GDCutterObjects3= [];
gdjs.IntDeskCode.GDPencilObjects1= [];
gdjs.IntDeskCode.GDPencilObjects2= [];
gdjs.IntDeskCode.GDPencilObjects3= [];
gdjs.IntDeskCode.GDNotebookObjects1= [];
gdjs.IntDeskCode.GDNotebookObjects2= [];
gdjs.IntDeskCode.GDNotebookObjects3= [];
gdjs.IntDeskCode.GDPegObjects1= [];
gdjs.IntDeskCode.GDPegObjects2= [];
gdjs.IntDeskCode.GDPegObjects3= [];
gdjs.IntDeskCode.GDClueObjects1= [];
gdjs.IntDeskCode.GDClueObjects2= [];
gdjs.IntDeskCode.GDClueObjects3= [];
gdjs.IntDeskCode.GDLiquid_9595GlueObjects1= [];
gdjs.IntDeskCode.GDLiquid_9595GlueObjects2= [];
gdjs.IntDeskCode.GDLiquid_9595GlueObjects3= [];
gdjs.IntDeskCode.GDCursorObjects1= [];
gdjs.IntDeskCode.GDCursorObjects2= [];
gdjs.IntDeskCode.GDCursorObjects3= [];


gdjs.IntDeskCode.asyncCallback23470956 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntDeskCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Key_Door"), gdjs.IntDeskCode.GDKey_9595DoorObjects2);

{for(var i = 0, len = gdjs.IntDeskCode.GDKey_9595DoorObjects2.length ;i < len;++i) {
    gdjs.IntDeskCode.GDKey_9595DoorObjects2[i].deleteFromScene(runtimeScene);
}
}gdjs.IntDeskCode.localVariables.length = 0;
}
gdjs.IntDeskCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntDeskCode.localVariables);
for (const obj of gdjs.IntDeskCode.GDKey_9595DoorObjects1) asyncObjectsList.addObject("Key_Door", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.1), (runtimeScene) => (gdjs.IntDeskCode.asyncCallback23470956(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.IntDeskCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Calculator"), gdjs.IntDeskCode.GDCalculatorObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntDeskCode.GDCalculatorObjects2.length;i<l;++i) {
    if ( gdjs.IntDeskCode.GDCalculatorObjects2[i].getBehavior("Draggable").isDragged() ) {
        isConditionTrue_0 = true;
        gdjs.IntDeskCode.GDCalculatorObjects2[k] = gdjs.IntDeskCode.GDCalculatorObjects2[i];
        ++k;
    }
}
gdjs.IntDeskCode.GDCalculatorObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23473404);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\calculator.mp3", 3, false, 50, 1);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Papers"), gdjs.IntDeskCode.GDPapersObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntDeskCode.GDPapersObjects1.length;i<l;++i) {
    if ( gdjs.IntDeskCode.GDPapersObjects1[i].getBehavior("Draggable").isDragged() ) {
        isConditionTrue_0 = true;
        gdjs.IntDeskCode.GDPapersObjects1[k] = gdjs.IntDeskCode.GDPapersObjects1[i];
        ++k;
    }
}
gdjs.IntDeskCode.GDPapersObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23474524);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\paper.mp3", 3, false, 50, 1);
}}

}


};gdjs.IntDeskCode.mapOfGDgdjs_9546IntDeskCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.IntDeskCode.GDCursorObjects2});
gdjs.IntDeskCode.asyncCallback23477748 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntDeskCode.localVariables);
{gdjs.evtTools.runtimeScene.popScene(runtimeScene);
}gdjs.IntDeskCode.localVariables.length = 0;
}
gdjs.IntDeskCode.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntDeskCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.IntDeskCode.asyncCallback23477748(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.IntDeskCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.IntDeskCode.GDCursorObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.IntDeskCode.mapOfGDgdjs_9546IntDeskCode_9546GDCursorObjects2Objects, 960, 540, "");
}{for(var i = 0, len = gdjs.IntDeskCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntDeskCode.GDCursorObjects2[i].getBehavior("Opacity").setOpacity(0);
}
}{gdjs.evtTools.input.hideCursor(runtimeScene);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeInTimer") >= 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntDeskCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntDeskCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntDeskCode.GDCursorObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeOutTimer") >= 0.6;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntDeskCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntDeskCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntDeskCode.GDCursorObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
}
{ //Subevents
gdjs.IntDeskCode.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntDeskCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntDeskCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntDeskCode.GDCursorObjects2[i].getBehavior("Scale").setScale(0.25);
}
}{for(var i = 0, len = gdjs.IntDeskCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntDeskCode.GDCursorObjects2[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntDeskCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntDeskCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntDeskCode.GDCursorObjects2[i].getBehavior("Animation").setAnimationName("Close");
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntDeskCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.IntDeskCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.IntDeskCode.GDCursorObjects1[i].getBehavior("Animation").setAnimationName("Open");
}
}}

}


};gdjs.IntDeskCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.input.hideCursor(runtimeScene);
}{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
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
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23468492);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.input.hideCursor(runtimeScene);
}{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\drawer_close.mp3", 4, false, 40, 1);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeOutTimer");
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Key_Door"), gdjs.IntDeskCode.GDKey_9595DoorObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntDeskCode.GDKey_9595DoorObjects1.length;i<l;++i) {
    if ( gdjs.IntDeskCode.GDKey_9595DoorObjects1[i].getBehavior("Draggable").wasJustDropped() ) {
        isConditionTrue_0 = true;
        gdjs.IntDeskCode.GDKey_9595DoorObjects1[k] = gdjs.IntDeskCode.GDKey_9595DoorObjects1[i];
        ++k;
    }
}
gdjs.IntDeskCode.GDKey_9595DoorObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23469916);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\pick_up_key.mp3", 4, false, 15, 1);
}{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(9), true);
}
{ //Subevents
gdjs.IntDeskCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(9), false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Key_Door"), gdjs.IntDeskCode.GDKey_9595DoorObjects1);
{for(var i = 0, len = gdjs.IntDeskCode.GDKey_9595DoorObjects1.length ;i < len;++i) {
    gdjs.IntDeskCode.GDKey_9595DoorObjects1[i].hide(false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(9), true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Key_Door"), gdjs.IntDeskCode.GDKey_9595DoorObjects1);
{for(var i = 0, len = gdjs.IntDeskCode.GDKey_9595DoorObjects1.length ;i < len;++i) {
    gdjs.IntDeskCode.GDKey_9595DoorObjects1[i].hide();
}
}}

}


{


gdjs.IntDeskCode.eventsList1(runtimeScene);
}


{


gdjs.IntDeskCode.eventsList3(runtimeScene);
}


};

gdjs.IntDeskCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.IntDeskCode.GDBackground_9595DeskObjects1.length = 0;
gdjs.IntDeskCode.GDBackground_9595DeskObjects2.length = 0;
gdjs.IntDeskCode.GDBackground_9595DeskObjects3.length = 0;
gdjs.IntDeskCode.GDCalculatorObjects1.length = 0;
gdjs.IntDeskCode.GDCalculatorObjects2.length = 0;
gdjs.IntDeskCode.GDCalculatorObjects3.length = 0;
gdjs.IntDeskCode.GDPapersObjects1.length = 0;
gdjs.IntDeskCode.GDPapersObjects2.length = 0;
gdjs.IntDeskCode.GDPapersObjects3.length = 0;
gdjs.IntDeskCode.GDKey_9595DoorObjects1.length = 0;
gdjs.IntDeskCode.GDKey_9595DoorObjects2.length = 0;
gdjs.IntDeskCode.GDKey_9595DoorObjects3.length = 0;
gdjs.IntDeskCode.GDDSObjects1.length = 0;
gdjs.IntDeskCode.GDDSObjects2.length = 0;
gdjs.IntDeskCode.GDDSObjects3.length = 0;
gdjs.IntDeskCode.GDPenObjects1.length = 0;
gdjs.IntDeskCode.GDPenObjects2.length = 0;
gdjs.IntDeskCode.GDPenObjects3.length = 0;
gdjs.IntDeskCode.GDPen_95952Objects1.length = 0;
gdjs.IntDeskCode.GDPen_95952Objects2.length = 0;
gdjs.IntDeskCode.GDPen_95952Objects3.length = 0;
gdjs.IntDeskCode.GDCameraObjects1.length = 0;
gdjs.IntDeskCode.GDCameraObjects2.length = 0;
gdjs.IntDeskCode.GDCameraObjects3.length = 0;
gdjs.IntDeskCode.GDPin_9595YellowObjects1.length = 0;
gdjs.IntDeskCode.GDPin_9595YellowObjects2.length = 0;
gdjs.IntDeskCode.GDPin_9595YellowObjects3.length = 0;
gdjs.IntDeskCode.GDPin_9595BlueObjects1.length = 0;
gdjs.IntDeskCode.GDPin_9595BlueObjects2.length = 0;
gdjs.IntDeskCode.GDPin_9595BlueObjects3.length = 0;
gdjs.IntDeskCode.GDPin_9595GreenObjects1.length = 0;
gdjs.IntDeskCode.GDPin_9595GreenObjects2.length = 0;
gdjs.IntDeskCode.GDPin_9595GreenObjects3.length = 0;
gdjs.IntDeskCode.GDPin_9595RedObjects1.length = 0;
gdjs.IntDeskCode.GDPin_9595RedObjects2.length = 0;
gdjs.IntDeskCode.GDPin_9595RedObjects3.length = 0;
gdjs.IntDeskCode.GDGlue_9595BarObjects1.length = 0;
gdjs.IntDeskCode.GDGlue_9595BarObjects2.length = 0;
gdjs.IntDeskCode.GDGlue_9595BarObjects3.length = 0;
gdjs.IntDeskCode.GDCutterObjects1.length = 0;
gdjs.IntDeskCode.GDCutterObjects2.length = 0;
gdjs.IntDeskCode.GDCutterObjects3.length = 0;
gdjs.IntDeskCode.GDPencilObjects1.length = 0;
gdjs.IntDeskCode.GDPencilObjects2.length = 0;
gdjs.IntDeskCode.GDPencilObjects3.length = 0;
gdjs.IntDeskCode.GDNotebookObjects1.length = 0;
gdjs.IntDeskCode.GDNotebookObjects2.length = 0;
gdjs.IntDeskCode.GDNotebookObjects3.length = 0;
gdjs.IntDeskCode.GDPegObjects1.length = 0;
gdjs.IntDeskCode.GDPegObjects2.length = 0;
gdjs.IntDeskCode.GDPegObjects3.length = 0;
gdjs.IntDeskCode.GDClueObjects1.length = 0;
gdjs.IntDeskCode.GDClueObjects2.length = 0;
gdjs.IntDeskCode.GDClueObjects3.length = 0;
gdjs.IntDeskCode.GDLiquid_9595GlueObjects1.length = 0;
gdjs.IntDeskCode.GDLiquid_9595GlueObjects2.length = 0;
gdjs.IntDeskCode.GDLiquid_9595GlueObjects3.length = 0;
gdjs.IntDeskCode.GDCursorObjects1.length = 0;
gdjs.IntDeskCode.GDCursorObjects2.length = 0;
gdjs.IntDeskCode.GDCursorObjects3.length = 0;

gdjs.IntDeskCode.eventsList4(runtimeScene);
gdjs.IntDeskCode.GDBackground_9595DeskObjects1.length = 0;
gdjs.IntDeskCode.GDBackground_9595DeskObjects2.length = 0;
gdjs.IntDeskCode.GDBackground_9595DeskObjects3.length = 0;
gdjs.IntDeskCode.GDCalculatorObjects1.length = 0;
gdjs.IntDeskCode.GDCalculatorObjects2.length = 0;
gdjs.IntDeskCode.GDCalculatorObjects3.length = 0;
gdjs.IntDeskCode.GDPapersObjects1.length = 0;
gdjs.IntDeskCode.GDPapersObjects2.length = 0;
gdjs.IntDeskCode.GDPapersObjects3.length = 0;
gdjs.IntDeskCode.GDKey_9595DoorObjects1.length = 0;
gdjs.IntDeskCode.GDKey_9595DoorObjects2.length = 0;
gdjs.IntDeskCode.GDKey_9595DoorObjects3.length = 0;
gdjs.IntDeskCode.GDDSObjects1.length = 0;
gdjs.IntDeskCode.GDDSObjects2.length = 0;
gdjs.IntDeskCode.GDDSObjects3.length = 0;
gdjs.IntDeskCode.GDPenObjects1.length = 0;
gdjs.IntDeskCode.GDPenObjects2.length = 0;
gdjs.IntDeskCode.GDPenObjects3.length = 0;
gdjs.IntDeskCode.GDPen_95952Objects1.length = 0;
gdjs.IntDeskCode.GDPen_95952Objects2.length = 0;
gdjs.IntDeskCode.GDPen_95952Objects3.length = 0;
gdjs.IntDeskCode.GDCameraObjects1.length = 0;
gdjs.IntDeskCode.GDCameraObjects2.length = 0;
gdjs.IntDeskCode.GDCameraObjects3.length = 0;
gdjs.IntDeskCode.GDPin_9595YellowObjects1.length = 0;
gdjs.IntDeskCode.GDPin_9595YellowObjects2.length = 0;
gdjs.IntDeskCode.GDPin_9595YellowObjects3.length = 0;
gdjs.IntDeskCode.GDPin_9595BlueObjects1.length = 0;
gdjs.IntDeskCode.GDPin_9595BlueObjects2.length = 0;
gdjs.IntDeskCode.GDPin_9595BlueObjects3.length = 0;
gdjs.IntDeskCode.GDPin_9595GreenObjects1.length = 0;
gdjs.IntDeskCode.GDPin_9595GreenObjects2.length = 0;
gdjs.IntDeskCode.GDPin_9595GreenObjects3.length = 0;
gdjs.IntDeskCode.GDPin_9595RedObjects1.length = 0;
gdjs.IntDeskCode.GDPin_9595RedObjects2.length = 0;
gdjs.IntDeskCode.GDPin_9595RedObjects3.length = 0;
gdjs.IntDeskCode.GDGlue_9595BarObjects1.length = 0;
gdjs.IntDeskCode.GDGlue_9595BarObjects2.length = 0;
gdjs.IntDeskCode.GDGlue_9595BarObjects3.length = 0;
gdjs.IntDeskCode.GDCutterObjects1.length = 0;
gdjs.IntDeskCode.GDCutterObjects2.length = 0;
gdjs.IntDeskCode.GDCutterObjects3.length = 0;
gdjs.IntDeskCode.GDPencilObjects1.length = 0;
gdjs.IntDeskCode.GDPencilObjects2.length = 0;
gdjs.IntDeskCode.GDPencilObjects3.length = 0;
gdjs.IntDeskCode.GDNotebookObjects1.length = 0;
gdjs.IntDeskCode.GDNotebookObjects2.length = 0;
gdjs.IntDeskCode.GDNotebookObjects3.length = 0;
gdjs.IntDeskCode.GDPegObjects1.length = 0;
gdjs.IntDeskCode.GDPegObjects2.length = 0;
gdjs.IntDeskCode.GDPegObjects3.length = 0;
gdjs.IntDeskCode.GDClueObjects1.length = 0;
gdjs.IntDeskCode.GDClueObjects2.length = 0;
gdjs.IntDeskCode.GDClueObjects3.length = 0;
gdjs.IntDeskCode.GDLiquid_9595GlueObjects1.length = 0;
gdjs.IntDeskCode.GDLiquid_9595GlueObjects2.length = 0;
gdjs.IntDeskCode.GDLiquid_9595GlueObjects3.length = 0;
gdjs.IntDeskCode.GDCursorObjects1.length = 0;
gdjs.IntDeskCode.GDCursorObjects2.length = 0;
gdjs.IntDeskCode.GDCursorObjects3.length = 0;


return;

}

gdjs['IntDeskCode'] = gdjs.IntDeskCode;
