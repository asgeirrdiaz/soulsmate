gdjs.IntKitchenDrawerCode = {};
gdjs.IntKitchenDrawerCode.localVariables = [];
gdjs.IntKitchenDrawerCode.GDForkObjects1_1final = [];

gdjs.IntKitchenDrawerCode.GDSpoonObjects1_1final = [];

gdjs.IntKitchenDrawerCode.GDBackground_9595Kitchen_9595DrawerObjects1= [];
gdjs.IntKitchenDrawerCode.GDBackground_9595Kitchen_9595DrawerObjects2= [];
gdjs.IntKitchenDrawerCode.GDBackground_9595Kitchen_9595DrawerObjects3= [];
gdjs.IntKitchenDrawerCode.GDKnifeObjects1= [];
gdjs.IntKitchenDrawerCode.GDKnifeObjects2= [];
gdjs.IntKitchenDrawerCode.GDKnifeObjects3= [];
gdjs.IntKitchenDrawerCode.GDCan_9595OpenerObjects1= [];
gdjs.IntKitchenDrawerCode.GDCan_9595OpenerObjects2= [];
gdjs.IntKitchenDrawerCode.GDCan_9595OpenerObjects3= [];
gdjs.IntKitchenDrawerCode.GDForkObjects1= [];
gdjs.IntKitchenDrawerCode.GDForkObjects2= [];
gdjs.IntKitchenDrawerCode.GDForkObjects3= [];
gdjs.IntKitchenDrawerCode.GDSpoonObjects1= [];
gdjs.IntKitchenDrawerCode.GDSpoonObjects2= [];
gdjs.IntKitchenDrawerCode.GDSpoonObjects3= [];
gdjs.IntKitchenDrawerCode.GDGloveObjects1= [];
gdjs.IntKitchenDrawerCode.GDGloveObjects2= [];
gdjs.IntKitchenDrawerCode.GDGloveObjects3= [];
gdjs.IntKitchenDrawerCode.GDKitchen_9595AccesoryObjects1= [];
gdjs.IntKitchenDrawerCode.GDKitchen_9595AccesoryObjects2= [];
gdjs.IntKitchenDrawerCode.GDKitchen_9595AccesoryObjects3= [];
gdjs.IntKitchenDrawerCode.GDPizza_9595CutterObjects1= [];
gdjs.IntKitchenDrawerCode.GDPizza_9595CutterObjects2= [];
gdjs.IntKitchenDrawerCode.GDPizza_9595CutterObjects3= [];
gdjs.IntKitchenDrawerCode.GDRollerObjects1= [];
gdjs.IntKitchenDrawerCode.GDRollerObjects2= [];
gdjs.IntKitchenDrawerCode.GDRollerObjects3= [];
gdjs.IntKitchenDrawerCode.GDSpatulaObjects1= [];
gdjs.IntKitchenDrawerCode.GDSpatulaObjects2= [];
gdjs.IntKitchenDrawerCode.GDSpatulaObjects3= [];
gdjs.IntKitchenDrawerCode.GDMetal_9595StrawObjects1= [];
gdjs.IntKitchenDrawerCode.GDMetal_9595StrawObjects2= [];
gdjs.IntKitchenDrawerCode.GDMetal_9595StrawObjects3= [];
gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects1= [];
gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects2= [];
gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects3= [];
gdjs.IntKitchenDrawerCode.GDCursorObjects1= [];
gdjs.IntKitchenDrawerCode.GDCursorObjects2= [];
gdjs.IntKitchenDrawerCode.GDCursorObjects3= [];


gdjs.IntKitchenDrawerCode.mapOfGDgdjs_9546IntKitchenDrawerCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.IntKitchenDrawerCode.GDCursorObjects1});
gdjs.IntKitchenDrawerCode.mapOfGDgdjs_9546IntKitchenDrawerCode_9546GDKnifeObjects1Objects = Hashtable.newFrom({"Knife": gdjs.IntKitchenDrawerCode.GDKnifeObjects1});
gdjs.IntKitchenDrawerCode.mapOfGDgdjs_9546IntKitchenDrawerCode_9546GDCursorObjects1Objects = Hashtable.newFrom({"Cursor": gdjs.IntKitchenDrawerCode.GDCursorObjects1});
gdjs.IntKitchenDrawerCode.mapOfGDgdjs_9546IntKitchenDrawerCode_9546GDKnifeObjects1Objects = Hashtable.newFrom({"Knife": gdjs.IntKitchenDrawerCode.GDKnifeObjects1});
gdjs.IntKitchenDrawerCode.asyncCallback22682636 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntKitchenDrawerCode.localVariables);
{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(14), true);
}{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\knife.mp3", 3, false, 30, 1);
}gdjs.IntKitchenDrawerCode.localVariables.length = 0;
}
gdjs.IntKitchenDrawerCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntKitchenDrawerCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.1), (runtimeScene) => (gdjs.IntKitchenDrawerCode.asyncCallback22682636(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.IntKitchenDrawerCode.asyncCallback22685108 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntKitchenDrawerCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Pluma_Rosa"), gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects2);

{for(var i = 0, len = gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects2.length ;i < len;++i) {
    gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects2[i].deleteFromScene(runtimeScene);
}
}gdjs.IntKitchenDrawerCode.localVariables.length = 0;
}
gdjs.IntKitchenDrawerCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntKitchenDrawerCode.localVariables);
for (const obj of gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects1) asyncObjectsList.addObject("Pluma_Rosa", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.1), (runtimeScene) => (gdjs.IntKitchenDrawerCode.asyncCallback22685108(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.IntKitchenDrawerCode.eventsList2 = function(runtimeScene) {

{

gdjs.IntKitchenDrawerCode.GDForkObjects1.length = 0;

gdjs.IntKitchenDrawerCode.GDSpoonObjects1.length = 0;


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{gdjs.IntKitchenDrawerCode.GDForkObjects1_1final.length = 0;
gdjs.IntKitchenDrawerCode.GDSpoonObjects1_1final.length = 0;
let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Fork"), gdjs.IntKitchenDrawerCode.GDForkObjects2);
for (var i = 0, k = 0, l = gdjs.IntKitchenDrawerCode.GDForkObjects2.length;i<l;++i) {
    if ( gdjs.IntKitchenDrawerCode.GDForkObjects2[i].getBehavior("Draggable").isDragged() ) {
        isConditionTrue_1 = true;
        gdjs.IntKitchenDrawerCode.GDForkObjects2[k] = gdjs.IntKitchenDrawerCode.GDForkObjects2[i];
        ++k;
    }
}
gdjs.IntKitchenDrawerCode.GDForkObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.IntKitchenDrawerCode.GDForkObjects2.length; j < jLen ; ++j) {
        if ( gdjs.IntKitchenDrawerCode.GDForkObjects1_1final.indexOf(gdjs.IntKitchenDrawerCode.GDForkObjects2[j]) === -1 )
            gdjs.IntKitchenDrawerCode.GDForkObjects1_1final.push(gdjs.IntKitchenDrawerCode.GDForkObjects2[j]);
    }
}
}
{
gdjs.copyArray(runtimeScene.getObjects("Spoon"), gdjs.IntKitchenDrawerCode.GDSpoonObjects2);
for (var i = 0, k = 0, l = gdjs.IntKitchenDrawerCode.GDSpoonObjects2.length;i<l;++i) {
    if ( gdjs.IntKitchenDrawerCode.GDSpoonObjects2[i].getBehavior("Draggable").isDragged() ) {
        isConditionTrue_1 = true;
        gdjs.IntKitchenDrawerCode.GDSpoonObjects2[k] = gdjs.IntKitchenDrawerCode.GDSpoonObjects2[i];
        ++k;
    }
}
gdjs.IntKitchenDrawerCode.GDSpoonObjects2.length = k;
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
    for (let j = 0, jLen = gdjs.IntKitchenDrawerCode.GDSpoonObjects2.length; j < jLen ; ++j) {
        if ( gdjs.IntKitchenDrawerCode.GDSpoonObjects1_1final.indexOf(gdjs.IntKitchenDrawerCode.GDSpoonObjects2[j]) === -1 )
            gdjs.IntKitchenDrawerCode.GDSpoonObjects1_1final.push(gdjs.IntKitchenDrawerCode.GDSpoonObjects2[j]);
    }
}
}
{
gdjs.copyArray(gdjs.IntKitchenDrawerCode.GDForkObjects1_1final, gdjs.IntKitchenDrawerCode.GDForkObjects1);
gdjs.copyArray(gdjs.IntKitchenDrawerCode.GDSpoonObjects1_1final, gdjs.IntKitchenDrawerCode.GDSpoonObjects1);
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22688372);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\cubiertos.mp3", 3, false, 30, 1);
}}

}


};gdjs.IntKitchenDrawerCode.asyncCallback22691772 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.IntKitchenDrawerCode.localVariables);
{gdjs.evtTools.runtimeScene.popScene(runtimeScene);
}gdjs.IntKitchenDrawerCode.localVariables.length = 0;
}
gdjs.IntKitchenDrawerCode.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.IntKitchenDrawerCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.IntKitchenDrawerCode.asyncCallback22691772(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.IntKitchenDrawerCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntKitchenDrawerCode.GDCursorObjects2);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeInTimer");
}{gdjs.evtTools.input.hideCursor(runtimeScene);
}{for(var i = 0, len = gdjs.IntKitchenDrawerCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntKitchenDrawerCode.GDCursorObjects2[i].getBehavior("Opacity").setOpacity(0);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeInTimer") >= 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntKitchenDrawerCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntKitchenDrawerCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntKitchenDrawerCode.GDCursorObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeOutTimer") >= 0.6;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntKitchenDrawerCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntKitchenDrawerCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntKitchenDrawerCode.GDCursorObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
}
{ //Subevents
gdjs.IntKitchenDrawerCode.eventsList3(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntKitchenDrawerCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntKitchenDrawerCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntKitchenDrawerCode.GDCursorObjects2[i].getBehavior("Scale").setScale(0.25);
}
}{for(var i = 0, len = gdjs.IntKitchenDrawerCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntKitchenDrawerCode.GDCursorObjects2[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntKitchenDrawerCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.IntKitchenDrawerCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.IntKitchenDrawerCode.GDCursorObjects2[i].getBehavior("Animation").setAnimationName("Close");
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntKitchenDrawerCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.IntKitchenDrawerCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.IntKitchenDrawerCode.GDCursorObjects1[i].getBehavior("Animation").setAnimationName("Open");
}
}}

}


};gdjs.IntKitchenDrawerCode.eventsList5 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22677324);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\drawer_open.mp3", 3, false, 30, 1);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeInTimer");
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22678908);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.input.hideCursor(runtimeScene);
}{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\drawer_close.mp3", 4, false, 30, 1);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeOutTimer");
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntKitchenDrawerCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("Knife"), gdjs.IntKitchenDrawerCode.GDKnifeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.IntKitchenDrawerCode.mapOfGDgdjs_9546IntKitchenDrawerCode_9546GDCursorObjects1Objects, gdjs.IntKitchenDrawerCode.mapOfGDgdjs_9546IntKitchenDrawerCode_9546GDKnifeObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22680540);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.IntKitchenDrawerCode.GDKnifeObjects1 */
{for(var i = 0, len = gdjs.IntKitchenDrawerCode.GDKnifeObjects1.length ;i < len;++i) {
    gdjs.IntKitchenDrawerCode.GDKnifeObjects1[i].getBehavior("Animation").setAnimationName("On");
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.IntKitchenDrawerCode.GDCursorObjects1);
gdjs.copyArray(runtimeScene.getObjects("Knife"), gdjs.IntKitchenDrawerCode.GDKnifeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.IntKitchenDrawerCode.mapOfGDgdjs_9546IntKitchenDrawerCode_9546GDCursorObjects1Objects, gdjs.IntKitchenDrawerCode.mapOfGDgdjs_9546IntKitchenDrawerCode_9546GDKnifeObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.IntKitchenDrawerCode.GDKnifeObjects1 */
{for(var i = 0, len = gdjs.IntKitchenDrawerCode.GDKnifeObjects1.length ;i < len;++i) {
    gdjs.IntKitchenDrawerCode.GDKnifeObjects1[i].getBehavior("Animation").setAnimationName("Off");
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Knife"), gdjs.IntKitchenDrawerCode.GDKnifeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntKitchenDrawerCode.GDKnifeObjects1.length;i<l;++i) {
    if ( gdjs.IntKitchenDrawerCode.GDKnifeObjects1[i].getBehavior("Draggable").wasJustDropped() ) {
        isConditionTrue_0 = true;
        gdjs.IntKitchenDrawerCode.GDKnifeObjects1[k] = gdjs.IntKitchenDrawerCode.GDKnifeObjects1[i];
        ++k;
    }
}
gdjs.IntKitchenDrawerCode.GDKnifeObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22682476);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.IntKitchenDrawerCode.GDKnifeObjects1 */
{for(var i = 0, len = gdjs.IntKitchenDrawerCode.GDKnifeObjects1.length ;i < len;++i) {
    gdjs.IntKitchenDrawerCode.GDKnifeObjects1[i].deleteFromScene(runtimeScene);
}
}
{ //Subevents
gdjs.IntKitchenDrawerCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pluma_Rosa"), gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects1.length;i<l;++i) {
    if ( gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects1[i].getBehavior("Draggable").wasJustDropped() ) {
        isConditionTrue_0 = true;
        gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects1[k] = gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects1[i];
        ++k;
    }
}
gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(22684228);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "assets\\sounds\\yippie.mp3", 5, false, 20, 1);
}{gdjs.evtTools.variable.setVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(8), true);
}
{ //Subevents
gdjs.IntKitchenDrawerCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(14), false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Knife"), gdjs.IntKitchenDrawerCode.GDKnifeObjects1);
{for(var i = 0, len = gdjs.IntKitchenDrawerCode.GDKnifeObjects1.length ;i < len;++i) {
    gdjs.IntKitchenDrawerCode.GDKnifeObjects1[i].hide(false);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(14), true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Knife"), gdjs.IntKitchenDrawerCode.GDKnifeObjects1);
{for(var i = 0, len = gdjs.IntKitchenDrawerCode.GDKnifeObjects1.length ;i < len;++i) {
    gdjs.IntKitchenDrawerCode.GDKnifeObjects1[i].hide();
}
}}

}


{


gdjs.IntKitchenDrawerCode.eventsList2(runtimeScene);
}


{


gdjs.IntKitchenDrawerCode.eventsList4(runtimeScene);
}


};

gdjs.IntKitchenDrawerCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.IntKitchenDrawerCode.GDBackground_9595Kitchen_9595DrawerObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDBackground_9595Kitchen_9595DrawerObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDBackground_9595Kitchen_9595DrawerObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDKnifeObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDKnifeObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDKnifeObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDCan_9595OpenerObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDCan_9595OpenerObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDCan_9595OpenerObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDForkObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDForkObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDForkObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDSpoonObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDSpoonObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDSpoonObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDGloveObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDGloveObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDGloveObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDKitchen_9595AccesoryObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDKitchen_9595AccesoryObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDKitchen_9595AccesoryObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDPizza_9595CutterObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDPizza_9595CutterObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDPizza_9595CutterObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDRollerObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDRollerObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDRollerObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDSpatulaObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDSpatulaObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDSpatulaObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDMetal_9595StrawObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDMetal_9595StrawObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDMetal_9595StrawObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDCursorObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDCursorObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDCursorObjects3.length = 0;

gdjs.IntKitchenDrawerCode.eventsList5(runtimeScene);
gdjs.IntKitchenDrawerCode.GDBackground_9595Kitchen_9595DrawerObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDBackground_9595Kitchen_9595DrawerObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDBackground_9595Kitchen_9595DrawerObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDKnifeObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDKnifeObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDKnifeObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDCan_9595OpenerObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDCan_9595OpenerObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDCan_9595OpenerObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDForkObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDForkObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDForkObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDSpoonObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDSpoonObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDSpoonObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDGloveObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDGloveObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDGloveObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDKitchen_9595AccesoryObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDKitchen_9595AccesoryObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDKitchen_9595AccesoryObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDPizza_9595CutterObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDPizza_9595CutterObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDPizza_9595CutterObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDRollerObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDRollerObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDRollerObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDSpatulaObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDSpatulaObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDSpatulaObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDMetal_9595StrawObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDMetal_9595StrawObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDMetal_9595StrawObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDPluma_9595RosaObjects3.length = 0;
gdjs.IntKitchenDrawerCode.GDCursorObjects1.length = 0;
gdjs.IntKitchenDrawerCode.GDCursorObjects2.length = 0;
gdjs.IntKitchenDrawerCode.GDCursorObjects3.length = 0;


return;

}

gdjs['IntKitchenDrawerCode'] = gdjs.IntKitchenDrawerCode;
