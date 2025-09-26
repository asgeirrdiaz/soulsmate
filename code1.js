gdjs.MenuCode = {};
gdjs.MenuCode.localVariables = [];
gdjs.MenuCode.GDBackgroundObjects1= [];
gdjs.MenuCode.GDBackgroundObjects2= [];
gdjs.MenuCode.GDBackgroundObjects3= [];
gdjs.MenuCode.GDPlayObjects1= [];
gdjs.MenuCode.GDPlayObjects2= [];
gdjs.MenuCode.GDPlayObjects3= [];
gdjs.MenuCode.GDControlsObjects1= [];
gdjs.MenuCode.GDControlsObjects2= [];
gdjs.MenuCode.GDControlsObjects3= [];
gdjs.MenuCode.GDCreditsObjects1= [];
gdjs.MenuCode.GDCreditsObjects2= [];
gdjs.MenuCode.GDCreditsObjects3= [];
gdjs.MenuCode.GDExitObjects1= [];
gdjs.MenuCode.GDExitObjects2= [];
gdjs.MenuCode.GDExitObjects3= [];
gdjs.MenuCode.GDIntroObjects1= [];
gdjs.MenuCode.GDIntroObjects2= [];
gdjs.MenuCode.GDIntroObjects3= [];
gdjs.MenuCode.GDCursorObjects1= [];
gdjs.MenuCode.GDCursorObjects2= [];
gdjs.MenuCode.GDCursorObjects3= [];
gdjs.MenuCode.GDReadObjects1= [];
gdjs.MenuCode.GDReadObjects2= [];
gdjs.MenuCode.GDReadObjects3= [];


gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.MenuCode.GDCursorObjects2});
gdjs.MenuCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.MenuCode.GDCursorObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects, 960, 540, "");
}{for(var i = 0, len = gdjs.MenuCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDCursorObjects2[i].getBehavior("Opacity").setOpacity(0);
}
}{gdjs.evtTools.input.hideCursor(runtimeScene);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeInTimer") >= 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.MenuCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.MenuCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDCursorObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.MenuCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.MenuCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDCursorObjects2[i].getBehavior("Scale").setScale(0.25);
}
}{for(var i = 0, len = gdjs.MenuCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDCursorObjects2[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.MenuCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.MenuCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDCursorObjects2[i].getBehavior("Animation").setAnimationName("Close");
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.MenuCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.MenuCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDCursorObjects1[i].getBehavior("Animation").setAnimationName("Open");
}
}}

}


};gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.MenuCode.GDCursorObjects2});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDPlayObjects2Objects = Hashtable.newFrom({"Play": gdjs.MenuCode.GDPlayObjects2});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDIntroObjects3Objects = Hashtable.newFrom({"Intro": gdjs.MenuCode.GDIntroObjects3});
gdjs.MenuCode.asyncCallback22848116 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.MenuCode.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Controls"), gdjs.MenuCode.GDControlsObjects3);
gdjs.copyArray(runtimeScene.getObjects("Credits"), gdjs.MenuCode.GDCreditsObjects3);
gdjs.copyArray(runtimeScene.getObjects("Exit"), gdjs.MenuCode.GDExitObjects3);
gdjs.copyArray(asyncObjectsList.getObjects("Play"), gdjs.MenuCode.GDPlayObjects3);

gdjs.copyArray(runtimeScene.getObjects("Read"), gdjs.MenuCode.GDReadObjects3);
gdjs.MenuCode.GDIntroObjects3.length = 0;

{gdjs.evtTools.input.hideCursor(runtimeScene);
}{for(var i = 0, len = gdjs.MenuCode.GDPlayObjects3.length ;i < len;++i) {
    gdjs.MenuCode.GDPlayObjects3[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.MenuCode.GDControlsObjects3.length ;i < len;++i) {
    gdjs.MenuCode.GDControlsObjects3[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.MenuCode.GDCreditsObjects3.length ;i < len;++i) {
    gdjs.MenuCode.GDCreditsObjects3[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.MenuCode.GDExitObjects3.length ;i < len;++i) {
    gdjs.MenuCode.GDExitObjects3[i].deleteFromScene(runtimeScene);
}
for(var i = 0, len = gdjs.MenuCode.GDReadObjects3.length ;i < len;++i) {
    gdjs.MenuCode.GDReadObjects3[i].deleteFromScene(runtimeScene);
}
}{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDIntroObjects3Objects, 0, 0, "");
}{for(var i = 0, len = gdjs.MenuCode.GDIntroObjects3.length ;i < len;++i) {
    gdjs.MenuCode.GDIntroObjects3[i].play();
}
}gdjs.MenuCode.localVariables.length = 0;
}
gdjs.MenuCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.MenuCode.localVariables);
for (const obj of gdjs.MenuCode.GDPlayObjects2) asyncObjectsList.addObject("Play", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.MenuCode.asyncCallback22848116(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.MenuCode.GDCursorObjects2});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDControlsObjects2Objects = Hashtable.newFrom({"Controls": gdjs.MenuCode.GDControlsObjects2});
gdjs.MenuCode.asyncCallback22851364 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.MenuCode.localVariables);
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Controls");
}gdjs.MenuCode.localVariables.length = 0;
}
gdjs.MenuCode.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.MenuCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.MenuCode.asyncCallback22851364(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.MenuCode.GDCursorObjects2});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCreditsObjects2Objects = Hashtable.newFrom({"Credits": gdjs.MenuCode.GDCreditsObjects2});
gdjs.MenuCode.asyncCallback22853132 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.MenuCode.localVariables);
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Credits");
}gdjs.MenuCode.localVariables.length = 0;
}
gdjs.MenuCode.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.MenuCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.MenuCode.asyncCallback22853132(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.MenuCode.GDCursorObjects2});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDExitObjects2Objects = Hashtable.newFrom({"Exit": gdjs.MenuCode.GDExitObjects2});
gdjs.MenuCode.asyncCallback22855868 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.MenuCode.localVariables);
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}gdjs.MenuCode.localVariables.length = 0;
}
gdjs.MenuCode.eventsList4 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.MenuCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.MenuCode.asyncCallback22855868(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.MenuCode.GDCursorObjects2});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDPlayObjects2Objects = Hashtable.newFrom({"Play": gdjs.MenuCode.GDPlayObjects2});
gdjs.MenuCode.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22858164);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "assets\\sounds\\button_hovered.mp3", false, 30, 1);
}}

}


};gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.MenuCode.GDCursorObjects2});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDPlayObjects2Objects = Hashtable.newFrom({"Play": gdjs.MenuCode.GDPlayObjects2});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.MenuCode.GDCursorObjects2});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDControlsObjects2Objects = Hashtable.newFrom({"Controls": gdjs.MenuCode.GDControlsObjects2});
gdjs.MenuCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22862060);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "assets\\sounds\\button_hovered.mp3", false, 30, 1);
}}

}


};gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.MenuCode.GDCursorObjects2});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDControlsObjects2Objects = Hashtable.newFrom({"Controls": gdjs.MenuCode.GDControlsObjects2});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.MenuCode.GDCursorObjects2});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCreditsObjects2Objects = Hashtable.newFrom({"Credits": gdjs.MenuCode.GDCreditsObjects2});
gdjs.MenuCode.eventsList7 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22865956);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "assets\\sounds\\button_hovered.mp3", false, 30, 1);
}}

}


};gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.MenuCode.GDCursorObjects2});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCreditsObjects2Objects = Hashtable.newFrom({"Credits": gdjs.MenuCode.GDCreditsObjects2});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.MenuCode.GDCursorObjects2});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDExitObjects2Objects = Hashtable.newFrom({"Exit": gdjs.MenuCode.GDExitObjects2});
gdjs.MenuCode.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22870028);
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "assets\\sounds\\button_hovered.mp3", false, 30, 1);
}}

}


};gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.MenuCode.GDCursorObjects1});
gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDExitObjects1Objects = Hashtable.newFrom({"Exit": gdjs.MenuCode.GDExitObjects1});
gdjs.MenuCode.eventsList9 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22838324);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeInTimer");
}{gdjs.evtTools.sound.stopMusicOnChannel(runtimeScene, 1);
}{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(1);
}{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(0);
}{runtimeScene.getGame().getVariables().getFromIndex(3).setNumber(1);
}{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(0);
}{runtimeScene.getGame().getVariables().getFromIndex(4).setNumber(6);
}{runtimeScene.getGame().getVariables().getFromIndex(5).setNumber(6);
}{runtimeScene.getGame().getVariables().getFromIndex(16).setNumber(0);
}{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(6), false);
}{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(7), false);
}{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(8), false);
}{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(9), false);
}{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(10), false);
}{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(11), false);
}{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(12), false);
}{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(13), false);
}{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(14), false);
}{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(15), false);
}{gdjs.evtTools.input.hideCursor(runtimeScene);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeInTimer") < 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Controls"), gdjs.MenuCode.GDControlsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Credits"), gdjs.MenuCode.GDCreditsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Exit"), gdjs.MenuCode.GDExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.MenuCode.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Read"), gdjs.MenuCode.GDReadObjects2);
{for(var i = 0, len = gdjs.MenuCode.GDPlayObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDPlayObjects2[i].hide();
}
for(var i = 0, len = gdjs.MenuCode.GDControlsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDControlsObjects2[i].hide();
}
for(var i = 0, len = gdjs.MenuCode.GDCreditsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDCreditsObjects2[i].hide();
}
for(var i = 0, len = gdjs.MenuCode.GDExitObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDExitObjects2[i].hide();
}
for(var i = 0, len = gdjs.MenuCode.GDReadObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDReadObjects2[i].hide();
}
}{for(var i = 0, len = gdjs.MenuCode.GDPlayObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDPlayObjects2[i].getBehavior("Tween").addObjectOpacityTween2("hide", 0, "easeTo", 0.1, false);
}
for(var i = 0, len = gdjs.MenuCode.GDControlsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDControlsObjects2[i].getBehavior("Tween").addObjectOpacityTween2("hide", 0, "easeTo", 0.1, false);
}
for(var i = 0, len = gdjs.MenuCode.GDCreditsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDCreditsObjects2[i].getBehavior("Tween").addObjectOpacityTween2("hide", 0, "easeTo", 0.1, false);
}
for(var i = 0, len = gdjs.MenuCode.GDExitObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDExitObjects2[i].getBehavior("Tween").addObjectOpacityTween2("hide", 0, "easeTo", 0.1, false);
}
for(var i = 0, len = gdjs.MenuCode.GDReadObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDReadObjects2[i].getBehavior("Tween").addObjectOpacityTween2("hide", 0, "easeTo", 0.1, false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeInTimer") >= 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Controls"), gdjs.MenuCode.GDControlsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Credits"), gdjs.MenuCode.GDCreditsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Exit"), gdjs.MenuCode.GDExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.MenuCode.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Read"), gdjs.MenuCode.GDReadObjects2);
{for(var i = 0, len = gdjs.MenuCode.GDPlayObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDPlayObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.MenuCode.GDControlsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDControlsObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.MenuCode.GDCreditsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDCreditsObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.MenuCode.GDExitObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDExitObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.MenuCode.GDReadObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDReadObjects2[i].hide(false);
}
}{for(var i = 0, len = gdjs.MenuCode.GDPlayObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDPlayObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.MenuCode.GDControlsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDControlsObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.MenuCode.GDCreditsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDCreditsObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.MenuCode.GDExitObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDExitObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.MenuCode.GDReadObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDReadObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.MenuCode.GDCursorObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.MenuCode.GDPlayObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDPlayObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22846924);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "assets\\sounds\\click.mp3", false, 75, 1);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeOutTimer");
}{gdjs.evtTools.sound.fadeMusicVolume(runtimeScene, 1, 0, 1);
}{gdjs.evtTools.sound.fadeMusicVolume(runtimeScene, 10, 0, 1);
}
{ //Subevents
gdjs.MenuCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Intro"), gdjs.MenuCode.GDIntroObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDIntroObjects2.length;i<l;++i) {
    if ( gdjs.MenuCode.GDIntroObjects2[i].isPlayed() ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDIntroObjects2[k] = gdjs.MenuCode.GDIntroObjects2[i];
        ++k;
    }
}
gdjs.MenuCode.GDIntroObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDIntroObjects2 */
{for(var i = 0, len = gdjs.MenuCode.GDIntroObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDIntroObjects2[i].setVolume(50);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Intro"), gdjs.MenuCode.GDIntroObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDIntroObjects2.length;i<l;++i) {
    if ( gdjs.MenuCode.GDIntroObjects2[i].isEnded() ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDIntroObjects2[k] = gdjs.MenuCode.GDIntroObjects2[i];
        ++k;
    }
}
gdjs.MenuCode.GDIntroObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22849932);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Level1", true);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Controls"), gdjs.MenuCode.GDControlsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.MenuCode.GDCursorObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDControlsObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22850884);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "assets\\sounds\\click.mp3", false, 75, 1);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeOutTimer");
}
{ //Subevents
gdjs.MenuCode.eventsList2(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Credits"), gdjs.MenuCode.GDCreditsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.MenuCode.GDCursorObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCreditsObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22852548);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "assets\\sounds\\click.mp3", false, 75, 1);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeOutTimer");
}
{ //Subevents
gdjs.MenuCode.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.MenuCode.GDCursorObjects2);
gdjs.copyArray(runtimeScene.getObjects("Exit"), gdjs.MenuCode.GDExitObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDExitObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22854260);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Background"), gdjs.MenuCode.GDBackgroundObjects2);
/* Reuse gdjs.MenuCode.GDCursorObjects2 */
{gdjs.evtTools.sound.playSound(runtimeScene, "assets\\sounds\\click.mp3", false, 75, 1);
}{gdjs.evtTools.sound.fadeMusicVolume(runtimeScene, 1, 0, 1);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeOutTimer");
}{for(var i = 0, len = gdjs.MenuCode.GDBackgroundObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDBackgroundObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 1, false);
}
}{for(var i = 0, len = gdjs.MenuCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDCursorObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 1, false);
}
}
{ //Subevents
gdjs.MenuCode.eventsList4(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeOutTimer") < 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Controls"), gdjs.MenuCode.GDControlsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Credits"), gdjs.MenuCode.GDCreditsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Exit"), gdjs.MenuCode.GDExitObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.MenuCode.GDPlayObjects2);
gdjs.copyArray(runtimeScene.getObjects("Read"), gdjs.MenuCode.GDReadObjects2);
{for(var i = 0, len = gdjs.MenuCode.GDPlayObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDPlayObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.MenuCode.GDControlsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDControlsObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.MenuCode.GDCreditsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDCreditsObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.MenuCode.GDExitObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDExitObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.MenuCode.GDReadObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDReadObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.MenuCode.GDCursorObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.MenuCode.GDPlayObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDPlayObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDPlayObjects2 */
{for(var i = 0, len = gdjs.MenuCode.GDPlayObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDPlayObjects2[i].getBehavior("Effect").enableEffect("Recolor", true);
}
}{for(var i = 0, len = gdjs.MenuCode.GDPlayObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDPlayObjects2[i].getBehavior("Effect").setEffectStringParameter("Shadow", "color", "0;0;0");
}
}
{ //Subevents
gdjs.MenuCode.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.MenuCode.GDCursorObjects2);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.MenuCode.GDPlayObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDPlayObjects2Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDPlayObjects2 */
{for(var i = 0, len = gdjs.MenuCode.GDPlayObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDPlayObjects2[i].getBehavior("Effect").enableEffect("Recolor", false);
}
}{for(var i = 0, len = gdjs.MenuCode.GDPlayObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDPlayObjects2[i].getBehavior("Effect").setEffectStringParameter("Shadow", "color", "82;112;121");
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Controls"), gdjs.MenuCode.GDControlsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.MenuCode.GDCursorObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDControlsObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDControlsObjects2 */
{for(var i = 0, len = gdjs.MenuCode.GDControlsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDControlsObjects2[i].getBehavior("Effect").enableEffect("Recolor", true);
}
}{for(var i = 0, len = gdjs.MenuCode.GDControlsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDControlsObjects2[i].getBehavior("Effect").setEffectStringParameter("Shadow", "color", "0;0;0");
}
}
{ //Subevents
gdjs.MenuCode.eventsList6(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Controls"), gdjs.MenuCode.GDControlsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.MenuCode.GDCursorObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDControlsObjects2Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDControlsObjects2 */
{for(var i = 0, len = gdjs.MenuCode.GDControlsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDControlsObjects2[i].getBehavior("Effect").enableEffect("Recolor", false);
}
}{for(var i = 0, len = gdjs.MenuCode.GDControlsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDControlsObjects2[i].getBehavior("Effect").setEffectStringParameter("Shadow", "color", "82;112;121");
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Credits"), gdjs.MenuCode.GDCreditsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.MenuCode.GDCursorObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCreditsObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDCreditsObjects2 */
{for(var i = 0, len = gdjs.MenuCode.GDCreditsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDCreditsObjects2[i].getBehavior("Effect").enableEffect("Recolor", true);
}
}{for(var i = 0, len = gdjs.MenuCode.GDCreditsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDCreditsObjects2[i].getBehavior("Effect").setEffectStringParameter("Shadow", "color", "0;0;0");
}
}
{ //Subevents
gdjs.MenuCode.eventsList7(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Credits"), gdjs.MenuCode.GDCreditsObjects2);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.MenuCode.GDCursorObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCreditsObjects2Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDCreditsObjects2 */
{for(var i = 0, len = gdjs.MenuCode.GDCreditsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDCreditsObjects2[i].getBehavior("Effect").enableEffect("Recolor", false);
}
}{for(var i = 0, len = gdjs.MenuCode.GDCreditsObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDCreditsObjects2[i].getBehavior("Effect").setEffectStringParameter("Shadow", "color", "82;112;121");
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.MenuCode.GDCursorObjects2);
gdjs.copyArray(runtimeScene.getObjects("Exit"), gdjs.MenuCode.GDExitObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects2Objects, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDExitObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDExitObjects2 */
{for(var i = 0, len = gdjs.MenuCode.GDExitObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDExitObjects2[i].getBehavior("Effect").enableEffect("Recolor", true);
}
}{for(var i = 0, len = gdjs.MenuCode.GDExitObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDExitObjects2[i].getBehavior("Effect").setEffectStringParameter("Shadow", "color", "0;0;0");
}
}
{ //Subevents
gdjs.MenuCode.eventsList8(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.MenuCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("Exit"), gdjs.MenuCode.GDExitObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDCursorObjects1Objects, gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDExitObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDExitObjects1 */
{for(var i = 0, len = gdjs.MenuCode.GDExitObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDExitObjects1[i].getBehavior("Effect").enableEffect("Recolor", false);
}
}{for(var i = 0, len = gdjs.MenuCode.GDExitObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDExitObjects1[i].getBehavior("Effect").setEffectStringParameter("Shadow", "color", "82;112;121");
}
}}

}


};gdjs.MenuCode.eventsList10 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(17)) == 0;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Read"), gdjs.MenuCode.GDReadObjects2);
{for(var i = 0, len = gdjs.MenuCode.GDReadObjects2.length ;i < len;++i) {
    gdjs.MenuCode.GDReadObjects2[i].hide(false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(17)) == 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Read"), gdjs.MenuCode.GDReadObjects1);
{for(var i = 0, len = gdjs.MenuCode.GDReadObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDReadObjects1[i].hide();
}
}}

}


};gdjs.MenuCode.eventsList11 = function(runtimeScene) {

{


gdjs.MenuCode.eventsList0(runtimeScene);
}


{


gdjs.MenuCode.eventsList9(runtimeScene);
}


{


gdjs.MenuCode.eventsList10(runtimeScene);
}


};

gdjs.MenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.MenuCode.GDBackgroundObjects1.length = 0;
gdjs.MenuCode.GDBackgroundObjects2.length = 0;
gdjs.MenuCode.GDBackgroundObjects3.length = 0;
gdjs.MenuCode.GDPlayObjects1.length = 0;
gdjs.MenuCode.GDPlayObjects2.length = 0;
gdjs.MenuCode.GDPlayObjects3.length = 0;
gdjs.MenuCode.GDControlsObjects1.length = 0;
gdjs.MenuCode.GDControlsObjects2.length = 0;
gdjs.MenuCode.GDControlsObjects3.length = 0;
gdjs.MenuCode.GDCreditsObjects1.length = 0;
gdjs.MenuCode.GDCreditsObjects2.length = 0;
gdjs.MenuCode.GDCreditsObjects3.length = 0;
gdjs.MenuCode.GDExitObjects1.length = 0;
gdjs.MenuCode.GDExitObjects2.length = 0;
gdjs.MenuCode.GDExitObjects3.length = 0;
gdjs.MenuCode.GDIntroObjects1.length = 0;
gdjs.MenuCode.GDIntroObjects2.length = 0;
gdjs.MenuCode.GDIntroObjects3.length = 0;
gdjs.MenuCode.GDCursorObjects1.length = 0;
gdjs.MenuCode.GDCursorObjects2.length = 0;
gdjs.MenuCode.GDCursorObjects3.length = 0;
gdjs.MenuCode.GDReadObjects1.length = 0;
gdjs.MenuCode.GDReadObjects2.length = 0;
gdjs.MenuCode.GDReadObjects3.length = 0;

gdjs.MenuCode.eventsList11(runtimeScene);
gdjs.MenuCode.GDBackgroundObjects1.length = 0;
gdjs.MenuCode.GDBackgroundObjects2.length = 0;
gdjs.MenuCode.GDBackgroundObjects3.length = 0;
gdjs.MenuCode.GDPlayObjects1.length = 0;
gdjs.MenuCode.GDPlayObjects2.length = 0;
gdjs.MenuCode.GDPlayObjects3.length = 0;
gdjs.MenuCode.GDControlsObjects1.length = 0;
gdjs.MenuCode.GDControlsObjects2.length = 0;
gdjs.MenuCode.GDControlsObjects3.length = 0;
gdjs.MenuCode.GDCreditsObjects1.length = 0;
gdjs.MenuCode.GDCreditsObjects2.length = 0;
gdjs.MenuCode.GDCreditsObjects3.length = 0;
gdjs.MenuCode.GDExitObjects1.length = 0;
gdjs.MenuCode.GDExitObjects2.length = 0;
gdjs.MenuCode.GDExitObjects3.length = 0;
gdjs.MenuCode.GDIntroObjects1.length = 0;
gdjs.MenuCode.GDIntroObjects2.length = 0;
gdjs.MenuCode.GDIntroObjects3.length = 0;
gdjs.MenuCode.GDCursorObjects1.length = 0;
gdjs.MenuCode.GDCursorObjects2.length = 0;
gdjs.MenuCode.GDCursorObjects3.length = 0;
gdjs.MenuCode.GDReadObjects1.length = 0;
gdjs.MenuCode.GDReadObjects2.length = 0;
gdjs.MenuCode.GDReadObjects3.length = 0;


return;

}

gdjs['MenuCode'] = gdjs.MenuCode;
