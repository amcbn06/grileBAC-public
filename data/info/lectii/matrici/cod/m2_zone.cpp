#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("mat.in");
int n, a[51][51];

int main()
{
    fin >> n;                           // matrice patratica n x n
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++)
            fin >> a[i][j];

    int dp = 0, ds = 0, dsp = 0, jsp = 0, dss = 0, jss = 0, margine = 0;
    int nord = 0, sud = 0, vest = 0, est = 0;
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++)
        {
            int x = a[i][j];
            if (i == j) dp += x;                    // diagonala principala: i = j
            if (i + j == n + 1) ds += x;            // diagonala secundara: i + j = n + 1
            if (i < j) dsp += x;                    // deasupra principalei
            if (i > j) jsp += x;                    // sub principala
            if (i + j < n + 1) dss += x;            // deasupra secundarei
            if (i + j > n + 1) jss += x;            // sub secundara
            if (i == 1 || j == 1 || i == n || j == n) margine += x;
            if (i < j && i + j < n + 1) nord += x;  // sferturile determinate de cele doua diagonale
            if (i > j && i + j > n + 1) sud += x;
            if (i > j && i + j < n + 1) vest += x;
            if (i < j && i + j > n + 1) est += x;
        }
    cout << "principala: " << dp << " secundara: " << ds << "\n";
    cout << "deasupra principalei: " << dsp << " sub principala: " << jsp << "\n";
    cout << "deasupra secundarei: " << dss << " sub secundara: " << jss << "\n";
    cout << "margine: " << margine << "\n";
    cout << "nord: " << nord << " sud: " << sud << " vest: " << vest << " est: " << est << "\n";
    return 0;
}
