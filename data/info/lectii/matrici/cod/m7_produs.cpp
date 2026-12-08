#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("mat.in");
int n, m, p, a[11][11], b[11][11], c[11][11];

int main()
{
    fin >> n >> m >> p;                 // A are n x m, B are m x p
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++)
            fin >> a[i][j];
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= p; j++)
            fin >> b[i][j];

    for (int i = 1; i <= n; i++)        // c[i][j] = linia i din A inmultita cu coloana j din B
        for (int j = 1; j <= p; j++)
        {
            c[i][j] = 0;
            for (int k = 1; k <= m; k++) c[i][j] += a[i][k] * b[k][j];
        }
    for (int i = 1; i <= n; i++)
    {
        for (int j = 1; j <= p; j++) cout << c[i][j] << " ";
        cout << "\n";
    }
    return 0;
}
