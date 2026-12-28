const fs=require('fs'),{execSync}=require('child_process');
const R='C:\\WinUI+',S=R+'\\src',D=R+'\\data',E=R+'\\WINUI.effects.exe',I=D+'\\winui.ico',M=S+'\\dpi.manifest';
fs.mkdirSync(S,{recursive:true});fs.mkdirSync(D,{recursive:true});
fs.writeFileSync(M,'<assembly manifestVersion="1.0" xmlns="urn:schemas-microsoft-com:asm.v1"><application xmlns="urn:schemas-microsoft-com:asm.v3"><windowsSettings><dpiAwareness xmlns="http://microsoft.com">PerMonitorV2</dpiAwareness></windowsSettings></application></assembly>');
const cs=`using System;using System.IO;using System.Media;using System.Diagnostics;using System.Threading;using System.Runtime.InteropServices;using System.Windows;using System.Windows.Controls;using System.Windows.Controls.Primitives;using System.Windows.Interop;using System.Windows.Media;using System.Windows.Media.Imaging;using Microsoft.Win32;
public static class Program{
[DllImport("dwmapi.dll")]static extern int DwmSetWindowAttribute(IntPtr h,int a,ref int v,int s);
static SolidColorBrush B(byte r,byte g,byte b,byte a=255){return new SolidColorBrush(Color.FromArgb(a,r,g,b));}
static ControlTemplate T(Brush bg,Brush hv,Brush bd){var t=new ControlTemplate(typeof(Button));var f=new FrameworkElementFactory(typeof(Border));f.Name="b";f.SetValue(Border.BackgroundProperty,bg);f.SetValue(Border.CornerRadiusProperty,new CornerRadius(6));f.SetValue(Border.BorderBrushProperty,bd);f.SetValue(Border.BorderThicknessProperty,new Thickness(1));var c=new FrameworkElementFactory(typeof(ContentPresenter));c.SetValue(ContentPresenter.HorizontalAlignmentProperty,HorizontalAlignment.Center);c.SetValue(ContentPresenter.VerticalAlignmentProperty,VerticalAlignment.Center);f.AppendChild(c);t.VisualTree=f;var tr=new Trigger{Property=UIElement.IsMouseOverProperty,Value=true};tr.Setters.Add(new Setter(Border.BackgroundProperty,hv,"b"));t.Triggers.Add(tr);return t;}
static StackPanel Ico(string g,string s,Brush fg){var p=new StackPanel{Orientation=Orientation.Horizontal};p.Children.Add(new TextBlock{Text=g,FontFamily=new FontFamily("Segoe Fluent Icons"),FontSize=15,Foreground=fg,VerticalAlignment=VerticalAlignment.Center,Margin=new Thickness(0,0,8,0)});p.Children.Add(new TextBlock{Text=s,Foreground=fg,VerticalAlignment=VerticalAlignment.Center});return p;}
static void Dwm(Window w,bool lt){w.SourceInitialized+=(s,e)=>{IntPtr h=new WindowInteropHelper(w).Handle;int d=lt?0:1,m=2;DwmSetWindowAttribute(h,20,ref d,4);DwmSetWindowAttribute(h,38,ref m,4);};}
[STAThread]public static void Main(){
string dir=AppDomain.CurrentDomain.BaseDirectory,dat=Path.Combine(dir,"data");
bool lt=Convert.ToInt32(Registry.GetValue(@"HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize","AppsUseLightTheme",0)??0)==1;
Brush bg=lt?B(243,243,243):B(32,32,36),fg=lt?B(24,24,28):Brushes.White,sub=lt?B(90,90,100):B(200,200,210),bBg=lt?B(255,255,255,220):B(45,45,52,220),bHv=lt?B(245,245,248):B(58,58,66),bBd=lt?B(0,0,0,28):B(255,255,255,24),acc=lt?B(0,103,192):B(118,185,237),aHv=lt?B(0,90,170):B(140,202,248),aFg=lt?Brushes.White:B(15,18,22);
var app=new Application();var hw=new Window{Title="WinUI-ifier+ MagicBox",Width=820,Height=540,ResizeMode=ResizeMode.NoResize,WindowStartupLocation=WindowStartupLocation.CenterScreen,Background=bg,Foreground=fg,FontFamily=new FontFamily("Segoe UI Variable Text, Segoe UI")};Dwm(hw,lt);
var hb=new StackPanel{Margin=new Thickness(24,16,24,14)};
hb.Children.Add(new TextBlock{Text="WinUI-ifier+ MagicBox",FontSize=22,FontWeight=FontWeights.SemiBold,Foreground=acc});
var vb=new TextBlock{Text="3026 Edition • Ready",FontSize=13,Foreground=sub,Margin=new Thickness(0,4,0,10)};hb.Children.Add(vb);
var tb=new TextBox{Text="yo! WinUI+ 3026 live test ping!!",Padding=new Thickness(8,6,8,6),Margin=new Thickness(4,0,4,12),Background=bBg,Foreground=fg,BorderBrush=bBd,FontSize=13};hb.Children.Add(tb);
var gd=new UniformGrid{Columns=4};
string[,] ap={{"\\uE8A7","Msg Box","DLG"},{"\\uE7BA","Warning","WARN"},{"\\uEA39","Error","ERR"},{"\\uE73E","Success","OK"},{"\\uE767","Chime","SND"},{"\\uE767","3026 Synth","SYN"},{"\\uE8C1","Slangify","SLG"},{"\\uE946","Rig Info","INF"},{"\\uE9D9","TaskMgr","taskmgr.exe"},{"\\uE756","CMD","cmd.exe"},{"\\uE756","PowerShell","powershell.exe"},{"\\uE713","Regedit","regedit.exe"},{"\\uE770","Control","control.exe"},{"\\uE8B7","Explorer","explorer.exe"},{"\\uE70F","Notepad","notepad.exe"},{"\\uE8EF","Calc","calc.exe"}};
for(int i=0;i<16;i++){string g=ap[i,0],l=ap[i,1],t=ap[i,2];var bt=new Button{Content=Ico(g,l,fg),Height=44,Margin=new Thickness(4),Template=T(bBg,bHv,bBd)};bt.Click+=(s,e)=>{
if(t=="DLG")MessageBox.Show(tb.Text,"WinUI+ 3026",MessageBoxButton.OK,MessageBoxImage.Information);
else if(t=="WARN")MessageBox.Show(tb.Text,"WinUI+ Warning",MessageBoxButton.OK,MessageBoxImage.Warning);
else if(t=="ERR")MessageBox.Show(tb.Text,"WinUI+ Glitch",MessageBoxButton.OK,MessageBoxImage.Error);
else if(t=="OK")MessageBox.Show(tb.Text,"Massive W",MessageBoxButton.OK,MessageBoxImage.Asterisk);
else if(t=="SND"){SystemSounds.Asterisk.Play();vb.Text="Blasted chime!";}
else if(t=="SYN"){new Thread(()=>{foreach(int n in new[]{523,659,784,1046})Console.Beep(n,90);}){IsBackground=true}.Start();vb.Text="Playing 3026 synth!";}
else if(t=="SLG"){tb.Text=tb.Text.Replace("you","u").Replace("your","ur")+" — no cap fam!!";vb.Text="Slangified!";}
else if(t=="INF")MessageBox.Show("OS: "+Environment.OSVersion+"\nCores: "+Environment.ProcessorCount,"3026 Rig Specs");
else Process.Start(new ProcessStartInfo(t){UseShellExecute=true});
};gd.Children.Add(bt);}
hb.Children.Add(gd);hw.Content=hb;app.Run(hw);}}`;
fs.writeFileSync(S+'\\Main.cs',cs,'utf8');
const csc='C:\\Windows\\Microsoft.NET\\Framework64\\v4.0.30319\\csc.exe',wpf='C:\\Windows\\Microsoft.NET\\Framework64\\v4.0.30319\\WPF';
execSync(`"${csc}" /nologo /target:winexe /out:"${E}" ${fs.existsSync(I)?`/win32icon:"${I}"`:''} /win32manifest:"${M}" /r:"${wpf}\\PresentationFramework.dll" /r:"${wpf}\\PresentationCore.dll" /r:"${wpf}\\WindowsBase.dll" /r:"System.Xaml.dll" "${S}\\Main.cs"`,{stdio:'inherit'});
console.log('MASSIVE W: WINUI.effects.exe IS BACK!');
