import { PayloadState } from './PayloadState.ts';

export class PayloadSounds {
    private static VOModule1: mod.VO;
    private static VOModule2: mod.VO;

    private static soundCheckpoint: mod.SFX;
    private static progressSound: mod.SFX;
    private static reverseSound: mod.SFX;
    private static preRoundCountdownBeep: mod.SFX;
    private static payloadMoving: mod.SFX;
    private static payloadIdle: mod.SFX;
    private static OOBSound: mod.SFX;
    private static countdown: mod.SFX;
    private static impact: mod.SFX;

    private static winning1 = false;
    private static winning2 = false;
    private static nearend = false;
    private static lowtime = false;
    private static nearendVO = false;
    private static idle = false;
    private static payloadenabled = true;
    private static lastSoundUpdatePos: mod.Vector = mod.CreateVector(0, 0, 0);
    private static musicPlayed = false;
    private static overtimePlayed = false;

    public static async init(): Promise<void> {
        PayloadSounds.VOModule1 = mod.SpawnObject(
            mod.RuntimeSpawn_Common.SFX_VOModule_OneShot2D,
            mod.CreateVector(0, 0, 0),
            mod.CreateVector(0, 0, 0)
        );
        PayloadSounds.VOModule2 = mod.SpawnObject(
            mod.RuntimeSpawn_Common.SFX_VOModule_OneShot2D,
            mod.CreateVector(0, 0, 0),
            mod.CreateVector(0, 0, 0)
        );

        PayloadSounds.soundCheckpoint = mod.SpawnObject(
            mod.RuntimeSpawn_Common.SFX_UI_Gamemode_Shared_CaptureObjectives_AreaUnlock_OneShot2D,
            mod.CreateVector(0, 0, 0),
            mod.CreateVector(0, 0, 0)
        );
        PayloadSounds.progressSound = mod.SpawnObject(
            mod.RuntimeSpawn_Common.SFX_UI_Gamemode_Shared_CaptureObjectives_CapturingTickIcon_IsFriendly_OneShot2D,
            mod.CreateVector(0, 0, 0),
            mod.CreateVector(0, 0, 0)
        );
        PayloadSounds.reverseSound = mod.SpawnObject(
            mod.RuntimeSpawn_Common.SFX_UI_Gamemode_Shared_CaptureObjectives_CapturingTickEnemy_OneShot2D,
            mod.CreateVector(0, 0, 0),
            mod.CreateVector(0, 0, 0)
        );
        PayloadSounds.preRoundCountdownBeep = mod.SpawnObject(
            mod.RuntimeSpawn_Common.SFX_UI_Shared_Countdown_Tick_OneShot2D,
            mod.CreateVector(0, 0, 0),
            mod.CreateVector(0, 0, 0)
        );
        PayloadSounds.OOBSound = mod.SpawnObject(
            mod.RuntimeSpawn_Common.SFX_UI_Gamemode_Shared_OutOfBounds_Countdown_OneShot2D,
            mod.CreateVector(0, 0, 0),
            mod.CreateVector(0, 0, 0)
        );
        PayloadSounds.countdown = mod.SpawnObject(
            mod.RuntimeSpawn_Common.SFX_UI_Gamemode_Shared_Intro_Countdown_Final_OneShot2D,
            mod.CreateVector(0, 0, 0),
            mod.CreateVector(0, 0, 0)
        );
        PayloadSounds.impact = mod.SpawnObject(
            mod.RuntimeSpawn_Common.SFX_UI_Gamemode_Shared_Intro_FinalImpact_OneShot2D,
            mod.CreateVector(0, 0, 0),
            mod.CreateVector(0, 0, 0)
        );

        PayloadSounds.payloadMoving = mod.SpawnObject(
            mod.RuntimeSpawn_Common.SFX_Gamemodes_Payload_Breacher_Exterior_Accel_SimpleLoop3D,
            PayloadState.instance.payloadPosition,
            mod.CreateVector(0, 0, 0),
            mod.CreateVector(1, 1, 1)
        );
        PayloadSounds.payloadIdle = mod.SpawnObject(
            mod.RuntimeSpawn_Common.SFX_Gamemodes_Payload_Breacher_Idle_SimpleLoop3D,
            PayloadState.instance.payloadPosition,
            mod.CreateVector(0, 0, 0),
            mod.CreateVector(1, 1, 1)
        );

        mod.LoadMusic(mod.MusicPackages.Core);
        await mod.Wait(1);
        mod.SetMusicParam(mod.MusicParams.Core_Amplitude, 1);
        //mod.PlayMusic(mod.MusicEvents.Core_LastPhaseBegin);

        mod.LoadMusic(mod.MusicPackages.Radio);
        await mod.Wait(1);
        mod.SetMusicParam(mod.MusicParams.Radio_Channel, 2);
        mod.SetMusicParam(mod.MusicParams.Radio_ContinueQueueOnTrackEnd, 1);
        mod.SetMusicParam(mod.MusicParams.Radio_Amplitude, 3);
        mod.SetMusicParam(mod.MusicParams.Radio_QueueTrackNumber, 7);
        mod.SetMusicParam(mod.MusicParams.Radio_LoopQueuedTracks, 1);
    }

    public static playCheckpointReachedSound(): void {
        PayloadSounds.nearend = false;
        PayloadSounds.lowtime = false;
        PayloadSounds.nearendVO = false;
        mod.PlaySound(PayloadSounds.soundCheckpoint, 0.7);
        mod.PlayMusic(mod.MusicEvents.Core_PhaseBegin);
        if (PayloadState.instance.reachedCheckpointIndex == PayloadState.instance.checkpointIndexes.length - 2) {
            mod.PlayVO(
                PayloadSounds.VOModule1,
                mod.VoiceOverEvents2D.CheckPointMovingToLastFriendly,
                mod.VoiceOverFlags.Alpha,
                mod.GetTeam(1)
            );
            mod.PlayVO(
                PayloadSounds.VOModule2,
                mod.VoiceOverEvents2D.CheckPointMovingToLastEnemy,
                mod.VoiceOverFlags.Alpha,
                mod.GetTeam(2)
            );
        } else if (PayloadState.instance.reachedCheckpointIndex == 1) {
            mod.PlayVO(
                PayloadSounds.VOModule1,
                mod.VoiceOverEvents2D.CheckPointFriendly,
                mod.VoiceOverFlags.Alpha,
                mod.GetTeam(1)
            );
            mod.PlayVO(
                PayloadSounds.VOModule2,
                mod.VoiceOverEvents2D.CheckPointEnemy,
                mod.VoiceOverFlags.Alpha,
                mod.GetTeam(2)
            );
        } else {
            mod.PlayVO(
                PayloadSounds.VOModule1,
                mod.VoiceOverEvents2D.CheckPointFriendlyAnother,
                mod.VoiceOverFlags.Alpha,
                mod.GetTeam(1)
            );
            mod.PlayVO(
                PayloadSounds.VOModule2,
                mod.VoiceOverEvents2D.CheckPointEnemyAnother,
                mod.VoiceOverFlags.Alpha,
                mod.GetTeam(2)
            );
        }
    }

    public static VOPushing(): void {
        if (!PayloadSounds.payloadenabled) return;
        if (PayloadSounds.idle || !PayloadSounds.winning1) {
            PayloadSounds.playPayloadMovingSound();
            PayloadSounds.idle = false;
        }
        if (!PayloadSounds.winning1) {
            PayloadSounds.winning1 = true;
            PayloadSounds.winning2 = false;
            mod.PlayVO(
                PayloadSounds.VOModule1,
                mod.VoiceOverEvents2D.ProgressMidWinning,
                mod.VoiceOverFlags.Alpha,
                mod.GetTeam(1)
            );
            mod.PlayVO(
                PayloadSounds.VOModule2,
                mod.VoiceOverEvents2D.ProgressMidLosing,
                mod.VoiceOverFlags.Alpha,
                mod.GetTeam(2)
            );
        }
    }

    public static VOPushingBack(): void {
        if (!PayloadSounds.payloadenabled) return;
        if (PayloadSounds.idle || !PayloadSounds.winning2) {
            PayloadSounds.playPayloadMovingSound();
            PayloadSounds.idle = false;
        }
        if (!PayloadSounds.winning2) {
            PayloadSounds.winning2 = true;
            PayloadSounds.winning1 = false;
            mod.PlayVO(
                PayloadSounds.VOModule2,
                mod.VoiceOverEvents2D.ProgressMidWinning,
                mod.VoiceOverFlags.Alpha,
                mod.GetTeam(2)
            );
            mod.PlayVO(
                PayloadSounds.VOModule1,
                mod.VoiceOverEvents2D.ProgressMidLosing,
                mod.VoiceOverFlags.Alpha,
                mod.GetTeam(1)
            );
        }
    }

    public static stopPayloadSound(): void {
        PayloadSounds.payloadenabled = false;
        mod.StopSound(PayloadSounds.payloadMoving);
        mod.StopSound(PayloadSounds.payloadIdle);
    }

    public static playPayloadMovingSound(): void {
        mod.PlaySound(PayloadSounds.payloadMoving, 0.9);
        mod.StopSound(PayloadSounds.payloadIdle);
    }

    public static playPayloadIdleSound(): void {
        if (!PayloadSounds.payloadenabled) return;
        if (!PayloadSounds.idle) {
            mod.StopSound(PayloadSounds.payloadMoving);
            mod.PlaySound(PayloadSounds.payloadIdle, 0.9);
            PayloadSounds.idle = true;
            PayloadSounds.lastSoundUpdatePos = PayloadState.instance.payloadPosition;
            mod.SetObjectTransform(
                PayloadSounds.payloadIdle,
                mod.CreateTransform(
                    mod.Add(PayloadState.instance.payloadPosition, mod.CreateVector(0, 1, 0)),
                    mod.CreateVector(0, 0, 0)
                )
            );
        }
    }

    public static updateSoundPositions(): void {
        if (mod.DistanceBetween(PayloadState.instance.payloadPosition, PayloadSounds.lastSoundUpdatePos) > 1.5) {
            PayloadSounds.lastSoundUpdatePos = PayloadState.instance.payloadPosition;
            mod.SetObjectTransform(
                PayloadSounds.payloadMoving,
                mod.CreateTransform(
                    mod.Add(PayloadState.instance.payloadPosition, mod.CreateVector(0, 1, 0)),
                    mod.CreateVector(0, 0, 0)
                )
            );
        }
    }

    public static playLowTimeVO(): void {
        if (!PayloadSounds.lowtime) {
            PayloadSounds.lowtime = true;
            mod.PlayVO(
                PayloadSounds.VOModule1,
                mod.VoiceOverEvents2D.TimeLow,
                mod.VoiceOverFlags.Alpha,
                mod.GetTeam(1)
            );
            mod.PlayVO(
                PayloadSounds.VOModule2,
                mod.VoiceOverEvents2D.TimeLow,
                mod.VoiceOverFlags.Alpha,
                mod.GetTeam(2)
            );
        }
    }

    public static playNearEndVO(): void {
        if (!PayloadSounds.nearendVO) {
            PayloadSounds.nearendVO = true;
            mod.PlayVO(
                PayloadSounds.VOModule1,
                mod.VoiceOverEvents2D.ProgressLateWinning,
                mod.VoiceOverFlags.Alpha,
                mod.GetTeam(1)
            );
            mod.PlayVO(
                PayloadSounds.VOModule2,
                mod.VoiceOverEvents2D.ProgressLateLosing,
                mod.VoiceOverFlags.Alpha,
                mod.GetTeam(2)
            );
        }
    }

    public static playNearEndMusic(): void {
        if (!PayloadSounds.nearend && PayloadState.instance.gameOngoing) {
            PayloadSounds.nearend = true;
            mod.PlayMusic(mod.MusicEvents.Core_Overtime_Loop);
        }
    }

    public static playPayloadReversingSound(player: mod.Player): void {
        mod.PlaySound(PayloadSounds.reverseSound, 0.2, player);
    }

    public static playPayloadProgressingSound(player: mod.Player): void {
        mod.PlaySound(PayloadSounds.progressSound, 0.2, player);
    }

    public static playPreRoundCountdownBeep(): void {
        mod.PlaySound(PayloadSounds.preRoundCountdownBeep, 1);
    }

    public static playFinalCountdown(): void {
        mod.PlaySound(PayloadSounds.countdown, 0.6);
    }

    public static playImpactSound(): void {
        mod.PlaySound(PayloadSounds.impact, 0.6);
    }

    public static endGameMusic(team: number): void {
        if (PayloadSounds.musicPlayed) return;
        PayloadSounds.musicPlayed = true;
        mod.PlayMusic(mod.MusicEvents.Radio_Stop);
        if (PayloadState.instance.progressInPercent > 99) {
            mod.SetMusicParam(mod.MusicParams.Core_IsWinning, 1);
        }
        mod.PlayMusic(mod.MusicEvents.Core_EndOfRound_Loop);
    }

    public static playOOBsound(player: mod.Player): void {
        mod.PlaySound(PayloadSounds.OOBSound, 0.6, player);
    }

    public static playOvertime(): void {
        if (PayloadSounds.overtimePlayed && PayloadState.instance.gameOngoing) return;
        mod.PlayMusic(mod.MusicEvents.Core_Stop);
        mod.PlayMusic(mod.MusicEvents.Radio_Play);
        PayloadSounds.overtimePlayed = true;
    }

    public static async stopOvertime(): Promise<void> {
        if (!PayloadSounds.overtimePlayed) return;

        let i = 3;
        while (i >= 0) {
            mod.SetMusicParam(mod.MusicParams.Radio_Amplitude, i);
            i -= 0.5;
            await mod.Wait(0.1);
        }
        mod.PlayMusic(mod.MusicEvents.Radio_Stop);
        mod.SetMusicParam(mod.MusicParams.Radio_Amplitude, 3);
        PayloadSounds.overtimePlayed = false;
    }
}
