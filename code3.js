gdjs.CreditsCode = {};
gdjs.CreditsCode.localVariables = [];
gdjs.CreditsCode.GDBackground_9595BlurObjects1= [];
gdjs.CreditsCode.GDBackground_9595BlurObjects2= [];
gdjs.CreditsCode.GDBackground_9595BlurObjects3= [];
gdjs.CreditsCode.GDBackgroundObjects1= [];
gdjs.CreditsCode.GDBackgroundObjects2= [];
gdjs.CreditsCode.GDBackgroundObjects3= [];
gdjs.CreditsCode.GDNotebookObjects1= [];
gdjs.CreditsCode.GDNotebookObjects2= [];
gdjs.CreditsCode.GDNotebookObjects3= [];
gdjs.CreditsCode.GDBackButtonObjects1= [];
gdjs.CreditsCode.GDBackButtonObjects2= [];
gdjs.CreditsCode.GDBackButtonObjects3= [];
gdjs.CreditsCode.GDMia_9595WalkingObjects1= [];
gdjs.CreditsCode.GDMia_9595WalkingObjects2= [];
gdjs.CreditsCode.GDMia_9595WalkingObjects3= [];
gdjs.CreditsCode.GDDobleJumpObjects1= [];
gdjs.CreditsCode.GDDobleJumpObjects2= [];
gdjs.CreditsCode.GDDobleJumpObjects3= [];
gdjs.CreditsCode.GDPages_95951Objects1= [];
gdjs.CreditsCode.GDPages_95951Objects2= [];
gdjs.CreditsCode.GDPages_95951Objects3= [];
gdjs.CreditsCode.GDPages_95952Objects1= [];
gdjs.CreditsCode.GDPages_95952Objects2= [];
gdjs.CreditsCode.GDPages_95952Objects3= [];
gdjs.CreditsCode.GDMia_9595WaitingObjects1= [];
gdjs.CreditsCode.GDMia_9595WaitingObjects2= [];
gdjs.CreditsCode.GDMia_9595WaitingObjects3= [];
gdjs.CreditsCode.GDLaia_9595WaitingObjects1= [];
gdjs.CreditsCode.GDLaia_9595WaitingObjects2= [];
gdjs.CreditsCode.GDLaia_9595WaitingObjects3= [];
gdjs.CreditsCode.GDLaia_9595DyingObjects1= [];
gdjs.CreditsCode.GDLaia_9595DyingObjects2= [];
gdjs.CreditsCode.GDLaia_9595DyingObjects3= [];
gdjs.CreditsCode.GDVictoria_9595ShootObjects1= [];
gdjs.CreditsCode.GDVictoria_9595ShootObjects2= [];
gdjs.CreditsCode.GDVictoria_9595ShootObjects3= [];
gdjs.CreditsCode.GDVictoria_9595WaitingObjects1= [];
gdjs.CreditsCode.GDVictoria_9595WaitingObjects2= [];
gdjs.CreditsCode.GDVictoria_9595WaitingObjects3= [];
gdjs.CreditsCode.GDPluma_9595AzulObjects1= [];
gdjs.CreditsCode.GDPluma_9595AzulObjects2= [];
gdjs.CreditsCode.GDPluma_9595AzulObjects3= [];
gdjs.CreditsCode.GDPluma_9595RojaObjects1= [];
gdjs.CreditsCode.GDPluma_9595RojaObjects2= [];
gdjs.CreditsCode.GDPluma_9595RojaObjects3= [];
gdjs.CreditsCode.GDPluma_9595RosaObjects1= [];
gdjs.CreditsCode.GDPluma_9595RosaObjects2= [];
gdjs.CreditsCode.GDPluma_9595RosaObjects3= [];
gdjs.CreditsCode.GDCursorObjects1= [];
gdjs.CreditsCode.GDCursorObjects2= [];
gdjs.CreditsCode.GDCursorObjects3= [];


gdjs.CreditsCode.mapOfGDgdjs_9546CreditsCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.CreditsCode.GDCursorObjects2});
gdjs.CreditsCode.mapOfGDgdjs_9546CreditsCode_9546GDBackButtonObjects2Objects = Hashtable.newFrom({"BackButton": gdjs.CreditsCode.GDBackButtonObjects2});
gdjs.CreditsCode.asyncCallback23329436 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.CreditsCode.localVariables);
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Menu");
}gdjs.CreditsCode.localVariables.length = 0;
}
gdjs.CreditsCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.CreditsCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1.5), (runtimeScene) => (gdjs.CreditsCode.asyncCallback23329436(runtimeScene, asyncObjectsList)));
}
}

}


};gdjs.CreditsCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeInTimer");
}{gdjs.evtTools.input.hideCursor(runtimeScene);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeInTimer") < 0.5;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BackButton"), gdjs.CreditsCode.GDBackButtonObjects2);
gdjs.copyArray(runtimeScene.getObjects("Background_Blur"), gdjs.CreditsCode.GDBackground_9595BlurObjects2);
gdjs.copyArray(runtimeScene.getObjects("DobleJump"), gdjs.CreditsCode.GDDobleJumpObjects2);
gdjs.copyArray(runtimeScene.getObjects("Laia_Dying"), gdjs.CreditsCode.GDLaia_9595DyingObjects2);
gdjs.copyArray(runtimeScene.getObjects("Laia_Waiting"), gdjs.CreditsCode.GDLaia_9595WaitingObjects2);
gdjs.copyArray(runtimeScene.getObjects("Mia_Waiting"), gdjs.CreditsCode.GDMia_9595WaitingObjects2);
gdjs.copyArray(runtimeScene.getObjects("Mia_Walking"), gdjs.CreditsCode.GDMia_9595WalkingObjects2);
gdjs.copyArray(runtimeScene.getObjects("Notebook"), gdjs.CreditsCode.GDNotebookObjects2);
gdjs.copyArray(runtimeScene.getObjects("Pages_1"), gdjs.CreditsCode.GDPages_95951Objects2);
gdjs.copyArray(runtimeScene.getObjects("Pages_2"), gdjs.CreditsCode.GDPages_95952Objects2);
gdjs.copyArray(runtimeScene.getObjects("Pluma_Azul"), gdjs.CreditsCode.GDPluma_9595AzulObjects2);
gdjs.copyArray(runtimeScene.getObjects("Pluma_Roja"), gdjs.CreditsCode.GDPluma_9595RojaObjects2);
gdjs.copyArray(runtimeScene.getObjects("Pluma_Rosa"), gdjs.CreditsCode.GDPluma_9595RosaObjects2);
gdjs.copyArray(runtimeScene.getObjects("Victoria_Shoot"), gdjs.CreditsCode.GDVictoria_9595ShootObjects2);
gdjs.copyArray(runtimeScene.getObjects("Victoria_Waiting"), gdjs.CreditsCode.GDVictoria_9595WaitingObjects2);
{for(var i = 0, len = gdjs.CreditsCode.GDBackButtonObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDBackButtonObjects2[i].hide();
}
for(var i = 0, len = gdjs.CreditsCode.GDNotebookObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDNotebookObjects2[i].hide();
}
}{for(var i = 0, len = gdjs.CreditsCode.GDBackground_9595BlurObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDBackground_9595BlurObjects2[i].hide();
}
}{for(var i = 0, len = gdjs.CreditsCode.GDMia_9595WalkingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDMia_9595WalkingObjects2[i].hide();
}
for(var i = 0, len = gdjs.CreditsCode.GDDobleJumpObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDDobleJumpObjects2[i].hide();
}
for(var i = 0, len = gdjs.CreditsCode.GDPages_95951Objects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPages_95951Objects2[i].hide();
}
for(var i = 0, len = gdjs.CreditsCode.GDPages_95952Objects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPages_95952Objects2[i].hide();
}
for(var i = 0, len = gdjs.CreditsCode.GDMia_9595WaitingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDMia_9595WaitingObjects2[i].hide();
}
for(var i = 0, len = gdjs.CreditsCode.GDLaia_9595WaitingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDLaia_9595WaitingObjects2[i].hide();
}
for(var i = 0, len = gdjs.CreditsCode.GDLaia_9595DyingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDLaia_9595DyingObjects2[i].hide();
}
for(var i = 0, len = gdjs.CreditsCode.GDVictoria_9595ShootObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDVictoria_9595ShootObjects2[i].hide();
}
for(var i = 0, len = gdjs.CreditsCode.GDVictoria_9595WaitingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDVictoria_9595WaitingObjects2[i].hide();
}
for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595AzulObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595AzulObjects2[i].hide();
}
for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595RojaObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595RojaObjects2[i].hide();
}
for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595RosaObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595RosaObjects2[i].hide();
}
}{for(var i = 0, len = gdjs.CreditsCode.GDBackButtonObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDBackButtonObjects2[i].getBehavior("Opacity").setOpacity(0);
}
for(var i = 0, len = gdjs.CreditsCode.GDNotebookObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDNotebookObjects2[i].getBehavior("Opacity").setOpacity(0);
}
}{for(var i = 0, len = gdjs.CreditsCode.GDBackground_9595BlurObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDBackground_9595BlurObjects2[i].getBehavior("Opacity").setOpacity(0);
}
}{for(var i = 0, len = gdjs.CreditsCode.GDMia_9595WalkingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDMia_9595WalkingObjects2[i].getBehavior("Opacity").setOpacity(0);
}
for(var i = 0, len = gdjs.CreditsCode.GDDobleJumpObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDDobleJumpObjects2[i].getBehavior("Opacity").setOpacity(0);
}
for(var i = 0, len = gdjs.CreditsCode.GDPages_95951Objects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPages_95951Objects2[i].getBehavior("Opacity").setOpacity(0);
}
for(var i = 0, len = gdjs.CreditsCode.GDPages_95952Objects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPages_95952Objects2[i].getBehavior("Opacity").setOpacity(0);
}
for(var i = 0, len = gdjs.CreditsCode.GDMia_9595WaitingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDMia_9595WaitingObjects2[i].getBehavior("Opacity").setOpacity(0);
}
for(var i = 0, len = gdjs.CreditsCode.GDLaia_9595WaitingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDLaia_9595WaitingObjects2[i].getBehavior("Opacity").setOpacity(0);
}
for(var i = 0, len = gdjs.CreditsCode.GDLaia_9595DyingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDLaia_9595DyingObjects2[i].getBehavior("Opacity").setOpacity(0);
}
for(var i = 0, len = gdjs.CreditsCode.GDVictoria_9595ShootObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDVictoria_9595ShootObjects2[i].getBehavior("Opacity").setOpacity(0);
}
for(var i = 0, len = gdjs.CreditsCode.GDVictoria_9595WaitingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDVictoria_9595WaitingObjects2[i].getBehavior("Opacity").setOpacity(0);
}
for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595AzulObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595AzulObjects2[i].getBehavior("Opacity").setOpacity(0);
}
for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595RojaObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595RojaObjects2[i].getBehavior("Opacity").setOpacity(0);
}
for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595RosaObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595RosaObjects2[i].getBehavior("Opacity").setOpacity(0);
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeInTimer") >= 0.5;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BackButton"), gdjs.CreditsCode.GDBackButtonObjects2);
gdjs.copyArray(runtimeScene.getObjects("Background_Blur"), gdjs.CreditsCode.GDBackground_9595BlurObjects2);
gdjs.copyArray(runtimeScene.getObjects("DobleJump"), gdjs.CreditsCode.GDDobleJumpObjects2);
gdjs.copyArray(runtimeScene.getObjects("Laia_Dying"), gdjs.CreditsCode.GDLaia_9595DyingObjects2);
gdjs.copyArray(runtimeScene.getObjects("Laia_Waiting"), gdjs.CreditsCode.GDLaia_9595WaitingObjects2);
gdjs.copyArray(runtimeScene.getObjects("Mia_Waiting"), gdjs.CreditsCode.GDMia_9595WaitingObjects2);
gdjs.copyArray(runtimeScene.getObjects("Mia_Walking"), gdjs.CreditsCode.GDMia_9595WalkingObjects2);
gdjs.copyArray(runtimeScene.getObjects("Notebook"), gdjs.CreditsCode.GDNotebookObjects2);
gdjs.copyArray(runtimeScene.getObjects("Pages_1"), gdjs.CreditsCode.GDPages_95951Objects2);
gdjs.copyArray(runtimeScene.getObjects("Pages_2"), gdjs.CreditsCode.GDPages_95952Objects2);
gdjs.copyArray(runtimeScene.getObjects("Pluma_Azul"), gdjs.CreditsCode.GDPluma_9595AzulObjects2);
gdjs.copyArray(runtimeScene.getObjects("Pluma_Roja"), gdjs.CreditsCode.GDPluma_9595RojaObjects2);
gdjs.copyArray(runtimeScene.getObjects("Pluma_Rosa"), gdjs.CreditsCode.GDPluma_9595RosaObjects2);
gdjs.copyArray(runtimeScene.getObjects("Victoria_Shoot"), gdjs.CreditsCode.GDVictoria_9595ShootObjects2);
gdjs.copyArray(runtimeScene.getObjects("Victoria_Waiting"), gdjs.CreditsCode.GDVictoria_9595WaitingObjects2);
{for(var i = 0, len = gdjs.CreditsCode.GDBackButtonObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDBackButtonObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.CreditsCode.GDNotebookObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDNotebookObjects2[i].hide(false);
}
}{for(var i = 0, len = gdjs.CreditsCode.GDBackground_9595BlurObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDBackground_9595BlurObjects2[i].hide(false);
}
}{for(var i = 0, len = gdjs.CreditsCode.GDMia_9595WalkingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDMia_9595WalkingObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.CreditsCode.GDDobleJumpObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDDobleJumpObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.CreditsCode.GDPages_95951Objects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPages_95951Objects2[i].hide(false);
}
for(var i = 0, len = gdjs.CreditsCode.GDPages_95952Objects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPages_95952Objects2[i].hide(false);
}
for(var i = 0, len = gdjs.CreditsCode.GDMia_9595WaitingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDMia_9595WaitingObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.CreditsCode.GDLaia_9595WaitingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDLaia_9595WaitingObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.CreditsCode.GDLaia_9595DyingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDLaia_9595DyingObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.CreditsCode.GDVictoria_9595ShootObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDVictoria_9595ShootObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.CreditsCode.GDVictoria_9595WaitingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDVictoria_9595WaitingObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595AzulObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595AzulObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595RojaObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595RojaObjects2[i].hide(false);
}
for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595RosaObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595RosaObjects2[i].hide(false);
}
}{for(var i = 0, len = gdjs.CreditsCode.GDBackButtonObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDBackButtonObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDNotebookObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDNotebookObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
}{for(var i = 0, len = gdjs.CreditsCode.GDBackground_9595BlurObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDBackground_9595BlurObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
}{for(var i = 0, len = gdjs.CreditsCode.GDMia_9595WalkingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDMia_9595WalkingObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDDobleJumpObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDDobleJumpObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDPages_95951Objects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPages_95951Objects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDPages_95952Objects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPages_95952Objects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDMia_9595WaitingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDMia_9595WaitingObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDLaia_9595WaitingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDLaia_9595WaitingObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDLaia_9595DyingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDLaia_9595DyingObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDVictoria_9595ShootObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDVictoria_9595ShootObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDVictoria_9595WaitingObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDVictoria_9595WaitingObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595AzulObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595AzulObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595RojaObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595RojaObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595RosaObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595RosaObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("BackButton"), gdjs.CreditsCode.GDBackButtonObjects2);
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.CreditsCode.GDCursorObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.CreditsCode.mapOfGDgdjs_9546CreditsCode_9546GDCursorObjects2Objects, gdjs.CreditsCode.mapOfGDgdjs_9546CreditsCode_9546GDBackButtonObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23326356);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "assets\\sounds\\click.mp3", false, 75, 1);
}{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "FadeOutTimer");
}{gdjs.evtTools.runtimeScene.removeTimer(runtimeScene, "FadeInTimer");
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeOutTimer") >= 0.1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BackButton"), gdjs.CreditsCode.GDBackButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("Background_Blur"), gdjs.CreditsCode.GDBackground_9595BlurObjects1);
gdjs.copyArray(runtimeScene.getObjects("DobleJump"), gdjs.CreditsCode.GDDobleJumpObjects1);
gdjs.copyArray(runtimeScene.getObjects("Laia_Dying"), gdjs.CreditsCode.GDLaia_9595DyingObjects1);
gdjs.copyArray(runtimeScene.getObjects("Laia_Waiting"), gdjs.CreditsCode.GDLaia_9595WaitingObjects1);
gdjs.copyArray(runtimeScene.getObjects("Mia_Waiting"), gdjs.CreditsCode.GDMia_9595WaitingObjects1);
gdjs.copyArray(runtimeScene.getObjects("Mia_Walking"), gdjs.CreditsCode.GDMia_9595WalkingObjects1);
gdjs.copyArray(runtimeScene.getObjects("Notebook"), gdjs.CreditsCode.GDNotebookObjects1);
gdjs.copyArray(runtimeScene.getObjects("Pages_1"), gdjs.CreditsCode.GDPages_95951Objects1);
gdjs.copyArray(runtimeScene.getObjects("Pages_2"), gdjs.CreditsCode.GDPages_95952Objects1);
gdjs.copyArray(runtimeScene.getObjects("Pluma_Azul"), gdjs.CreditsCode.GDPluma_9595AzulObjects1);
gdjs.copyArray(runtimeScene.getObjects("Pluma_Roja"), gdjs.CreditsCode.GDPluma_9595RojaObjects1);
gdjs.copyArray(runtimeScene.getObjects("Pluma_Rosa"), gdjs.CreditsCode.GDPluma_9595RosaObjects1);
gdjs.copyArray(runtimeScene.getObjects("Victoria_Shoot"), gdjs.CreditsCode.GDVictoria_9595ShootObjects1);
gdjs.copyArray(runtimeScene.getObjects("Victoria_Waiting"), gdjs.CreditsCode.GDVictoria_9595WaitingObjects1);
{for(var i = 0, len = gdjs.CreditsCode.GDBackButtonObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDBackButtonObjects1[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDNotebookObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDNotebookObjects1[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
}{for(var i = 0, len = gdjs.CreditsCode.GDBackground_9595BlurObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDBackground_9595BlurObjects1[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
}{for(var i = 0, len = gdjs.CreditsCode.GDMia_9595WalkingObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDMia_9595WalkingObjects1[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDDobleJumpObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDDobleJumpObjects1[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDPages_95951Objects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDPages_95951Objects1[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDPages_95952Objects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDPages_95952Objects1[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDMia_9595WaitingObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDMia_9595WaitingObjects1[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDLaia_9595WaitingObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDLaia_9595WaitingObjects1[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDLaia_9595DyingObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDLaia_9595DyingObjects1[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDVictoria_9595ShootObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDVictoria_9595ShootObjects1[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDVictoria_9595WaitingObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDVictoria_9595WaitingObjects1[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595AzulObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595AzulObjects1[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595RojaObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595RojaObjects1[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595RosaObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595RosaObjects1[i].getBehavior("Tween").addObjectOpacityTween2("fade_out", 0, "linear", 0.2, false);
}
}
{ //Subevents
gdjs.CreditsCode.eventsList0(runtimeScene);} //End of subevents
}

}


};gdjs.CreditsCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(6), true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23330308);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pluma_Azul"), gdjs.CreditsCode.GDPluma_9595AzulObjects2);
{for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595AzulObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595AzulObjects2[i].setColor("252;252;252");
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(7), true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23331236);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pluma_Roja"), gdjs.CreditsCode.GDPluma_9595RojaObjects2);
{for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595RojaObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595RojaObjects2[i].setColor("252;252;252");
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(8), true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23332180);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pluma_Rosa"), gdjs.CreditsCode.GDPluma_9595RosaObjects2);
{for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595RosaObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595RosaObjects2[i].setColor("252;252;252");
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(6), false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23333188);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pluma_Azul"), gdjs.CreditsCode.GDPluma_9595AzulObjects2);
{for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595AzulObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595AzulObjects2[i].setColor("102;100;100");
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(7), false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23334156);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pluma_Roja"), gdjs.CreditsCode.GDPluma_9595RojaObjects2);
{for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595RojaObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595RojaObjects2[i].setColor("102;100;100");
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.variable.getVariableBoolean(runtimeScene.getGame().getVariables().getFromIndex(8), false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(23335124);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Pluma_Rosa"), gdjs.CreditsCode.GDPluma_9595RosaObjects1);
{for(var i = 0, len = gdjs.CreditsCode.GDPluma_9595RosaObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDPluma_9595RosaObjects1[i].setColor("102;100;100");
}
}}

}


};gdjs.CreditsCode.mapOfGDgdjs_9546CreditsCode_9546GDCursorObjects2Objects = Hashtable.newFrom({"Cursor": gdjs.CreditsCode.GDCursorObjects2});
gdjs.CreditsCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.CreditsCode.GDCursorObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.CreditsCode.mapOfGDgdjs_9546CreditsCode_9546GDCursorObjects2Objects, 960, 540, "");
}{for(var i = 0, len = gdjs.CreditsCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDCursorObjects2[i].getBehavior("Opacity").setOpacity(0);
}
}{gdjs.evtTools.input.hideCursor(runtimeScene);
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "FadeInTimer") >= 1;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.CreditsCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.CreditsCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDCursorObjects2[i].getBehavior("Tween").addObjectOpacityTween2("fade_in", 255, "linear", 0.2, false);
}
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.CreditsCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.CreditsCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDCursorObjects2[i].getBehavior("Scale").setScale(0.25);
}
}{for(var i = 0, len = gdjs.CreditsCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDCursorObjects2[i].setPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.CreditsCode.GDCursorObjects2);
{for(var i = 0, len = gdjs.CreditsCode.GDCursorObjects2.length ;i < len;++i) {
    gdjs.CreditsCode.GDCursorObjects2[i].getBehavior("Animation").setAnimationName("Close");
}
}}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Cursor"), gdjs.CreditsCode.GDCursorObjects1);
{for(var i = 0, len = gdjs.CreditsCode.GDCursorObjects1.length ;i < len;++i) {
    gdjs.CreditsCode.GDCursorObjects1[i].getBehavior("Animation").setAnimationName("Open");
}
}}

}


};gdjs.CreditsCode.eventsList4 = function(runtimeScene) {

{


gdjs.CreditsCode.eventsList1(runtimeScene);
}


{


gdjs.CreditsCode.eventsList2(runtimeScene);
}


{


gdjs.CreditsCode.eventsList3(runtimeScene);
}


};

gdjs.CreditsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.CreditsCode.GDBackground_9595BlurObjects1.length = 0;
gdjs.CreditsCode.GDBackground_9595BlurObjects2.length = 0;
gdjs.CreditsCode.GDBackground_9595BlurObjects3.length = 0;
gdjs.CreditsCode.GDBackgroundObjects1.length = 0;
gdjs.CreditsCode.GDBackgroundObjects2.length = 0;
gdjs.CreditsCode.GDBackgroundObjects3.length = 0;
gdjs.CreditsCode.GDNotebookObjects1.length = 0;
gdjs.CreditsCode.GDNotebookObjects2.length = 0;
gdjs.CreditsCode.GDNotebookObjects3.length = 0;
gdjs.CreditsCode.GDBackButtonObjects1.length = 0;
gdjs.CreditsCode.GDBackButtonObjects2.length = 0;
gdjs.CreditsCode.GDBackButtonObjects3.length = 0;
gdjs.CreditsCode.GDMia_9595WalkingObjects1.length = 0;
gdjs.CreditsCode.GDMia_9595WalkingObjects2.length = 0;
gdjs.CreditsCode.GDMia_9595WalkingObjects3.length = 0;
gdjs.CreditsCode.GDDobleJumpObjects1.length = 0;
gdjs.CreditsCode.GDDobleJumpObjects2.length = 0;
gdjs.CreditsCode.GDDobleJumpObjects3.length = 0;
gdjs.CreditsCode.GDPages_95951Objects1.length = 0;
gdjs.CreditsCode.GDPages_95951Objects2.length = 0;
gdjs.CreditsCode.GDPages_95951Objects3.length = 0;
gdjs.CreditsCode.GDPages_95952Objects1.length = 0;
gdjs.CreditsCode.GDPages_95952Objects2.length = 0;
gdjs.CreditsCode.GDPages_95952Objects3.length = 0;
gdjs.CreditsCode.GDMia_9595WaitingObjects1.length = 0;
gdjs.CreditsCode.GDMia_9595WaitingObjects2.length = 0;
gdjs.CreditsCode.GDMia_9595WaitingObjects3.length = 0;
gdjs.CreditsCode.GDLaia_9595WaitingObjects1.length = 0;
gdjs.CreditsCode.GDLaia_9595WaitingObjects2.length = 0;
gdjs.CreditsCode.GDLaia_9595WaitingObjects3.length = 0;
gdjs.CreditsCode.GDLaia_9595DyingObjects1.length = 0;
gdjs.CreditsCode.GDLaia_9595DyingObjects2.length = 0;
gdjs.CreditsCode.GDLaia_9595DyingObjects3.length = 0;
gdjs.CreditsCode.GDVictoria_9595ShootObjects1.length = 0;
gdjs.CreditsCode.GDVictoria_9595ShootObjects2.length = 0;
gdjs.CreditsCode.GDVictoria_9595ShootObjects3.length = 0;
gdjs.CreditsCode.GDVictoria_9595WaitingObjects1.length = 0;
gdjs.CreditsCode.GDVictoria_9595WaitingObjects2.length = 0;
gdjs.CreditsCode.GDVictoria_9595WaitingObjects3.length = 0;
gdjs.CreditsCode.GDPluma_9595AzulObjects1.length = 0;
gdjs.CreditsCode.GDPluma_9595AzulObjects2.length = 0;
gdjs.CreditsCode.GDPluma_9595AzulObjects3.length = 0;
gdjs.CreditsCode.GDPluma_9595RojaObjects1.length = 0;
gdjs.CreditsCode.GDPluma_9595RojaObjects2.length = 0;
gdjs.CreditsCode.GDPluma_9595RojaObjects3.length = 0;
gdjs.CreditsCode.GDPluma_9595RosaObjects1.length = 0;
gdjs.CreditsCode.GDPluma_9595RosaObjects2.length = 0;
gdjs.CreditsCode.GDPluma_9595RosaObjects3.length = 0;
gdjs.CreditsCode.GDCursorObjects1.length = 0;
gdjs.CreditsCode.GDCursorObjects2.length = 0;
gdjs.CreditsCode.GDCursorObjects3.length = 0;

gdjs.CreditsCode.eventsList4(runtimeScene);
gdjs.CreditsCode.GDBackground_9595BlurObjects1.length = 0;
gdjs.CreditsCode.GDBackground_9595BlurObjects2.length = 0;
gdjs.CreditsCode.GDBackground_9595BlurObjects3.length = 0;
gdjs.CreditsCode.GDBackgroundObjects1.length = 0;
gdjs.CreditsCode.GDBackgroundObjects2.length = 0;
gdjs.CreditsCode.GDBackgroundObjects3.length = 0;
gdjs.CreditsCode.GDNotebookObjects1.length = 0;
gdjs.CreditsCode.GDNotebookObjects2.length = 0;
gdjs.CreditsCode.GDNotebookObjects3.length = 0;
gdjs.CreditsCode.GDBackButtonObjects1.length = 0;
gdjs.CreditsCode.GDBackButtonObjects2.length = 0;
gdjs.CreditsCode.GDBackButtonObjects3.length = 0;
gdjs.CreditsCode.GDMia_9595WalkingObjects1.length = 0;
gdjs.CreditsCode.GDMia_9595WalkingObjects2.length = 0;
gdjs.CreditsCode.GDMia_9595WalkingObjects3.length = 0;
gdjs.CreditsCode.GDDobleJumpObjects1.length = 0;
gdjs.CreditsCode.GDDobleJumpObjects2.length = 0;
gdjs.CreditsCode.GDDobleJumpObjects3.length = 0;
gdjs.CreditsCode.GDPages_95951Objects1.length = 0;
gdjs.CreditsCode.GDPages_95951Objects2.length = 0;
gdjs.CreditsCode.GDPages_95951Objects3.length = 0;
gdjs.CreditsCode.GDPages_95952Objects1.length = 0;
gdjs.CreditsCode.GDPages_95952Objects2.length = 0;
gdjs.CreditsCode.GDPages_95952Objects3.length = 0;
gdjs.CreditsCode.GDMia_9595WaitingObjects1.length = 0;
gdjs.CreditsCode.GDMia_9595WaitingObjects2.length = 0;
gdjs.CreditsCode.GDMia_9595WaitingObjects3.length = 0;
gdjs.CreditsCode.GDLaia_9595WaitingObjects1.length = 0;
gdjs.CreditsCode.GDLaia_9595WaitingObjects2.length = 0;
gdjs.CreditsCode.GDLaia_9595WaitingObjects3.length = 0;
gdjs.CreditsCode.GDLaia_9595DyingObjects1.length = 0;
gdjs.CreditsCode.GDLaia_9595DyingObjects2.length = 0;
gdjs.CreditsCode.GDLaia_9595DyingObjects3.length = 0;
gdjs.CreditsCode.GDVictoria_9595ShootObjects1.length = 0;
gdjs.CreditsCode.GDVictoria_9595ShootObjects2.length = 0;
gdjs.CreditsCode.GDVictoria_9595ShootObjects3.length = 0;
gdjs.CreditsCode.GDVictoria_9595WaitingObjects1.length = 0;
gdjs.CreditsCode.GDVictoria_9595WaitingObjects2.length = 0;
gdjs.CreditsCode.GDVictoria_9595WaitingObjects3.length = 0;
gdjs.CreditsCode.GDPluma_9595AzulObjects1.length = 0;
gdjs.CreditsCode.GDPluma_9595AzulObjects2.length = 0;
gdjs.CreditsCode.GDPluma_9595AzulObjects3.length = 0;
gdjs.CreditsCode.GDPluma_9595RojaObjects1.length = 0;
gdjs.CreditsCode.GDPluma_9595RojaObjects2.length = 0;
gdjs.CreditsCode.GDPluma_9595RojaObjects3.length = 0;
gdjs.CreditsCode.GDPluma_9595RosaObjects1.length = 0;
gdjs.CreditsCode.GDPluma_9595RosaObjects2.length = 0;
gdjs.CreditsCode.GDPluma_9595RosaObjects3.length = 0;
gdjs.CreditsCode.GDCursorObjects1.length = 0;
gdjs.CreditsCode.GDCursorObjects2.length = 0;
gdjs.CreditsCode.GDCursorObjects3.length = 0;


return;

}

gdjs['CreditsCode'] = gdjs.CreditsCode;
