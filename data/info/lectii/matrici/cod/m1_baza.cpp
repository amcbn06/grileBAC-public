#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("mat.in");
int n, m, a[51][51];

int main()
{
    fin >> n >> m;                      // n linii, m coloane
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            fin >> a[i][j];

    cout << "linii:";                   // suma fiecarei linii
    int ilin = 1, smax = 0;
    for (int i = 1; i <= n; i++)
    {
        int s = 0;
        for (int j = 1; j <= m; j++) s += a[i][j];
        cout << " " << s;
        if (i == 1 || s > smax) { smax = s; ilin = i; }
    }
    cout << "\ncoloane:";               // suma fiecarei coloane
    for (int j = 1; j <= m; j++)
    {
        int s = 0;
        for (int i = 1; i <= n; i++) s += a[i][j];
        cout << " " << s;
    }
    int mx = a[1][1], pi = 1, pj = 1, pare = 0;
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
        {
            if (a[i][j] > mx) { mx = a[i][j]; pi = i; pj = j; }
            if (a[i][j] % 2 == 0) pare++;
        }
    cout << "\nmaxim: " << mx << " la (" << pi << "," << pj << ")\n";
    cout << "pare: " << pare << "\n";
    cout << "linia cu suma maxima: " << ilin << "\n";
    return 0;
}
